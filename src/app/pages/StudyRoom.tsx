import { useState } from "react";
import { useParams } from "react-router";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  Users,
  MessageCircle,
  FileText,
  Clock,
  Play,
  Pause,
  Send,
  Download,
  Share2,
} from "lucide-react";

const groupMembers = [
  { id: 1, name: "Sarah Chen", status: "online", avatar: "SC" },
  { id: 2, name: "Amit Patel", status: "online", avatar: "AP" },
  { id: 3, name: "Maya Johnson", status: "studying", avatar: "MJ" },
  { id: 4, name: "Rahul Kumar", status: "offline", avatar: "RK" },
  { id: 5, name: "Lisa Wang", status: "online", avatar: "LW" },
  { id: 6, name: "John Smith", status: "studying", avatar: "JS" },
];

const chatMessages = [
  { id: 1, user: "Sarah Chen", message: "Hey everyone! Ready to start?", time: "10:30 AM" },
  { id: 2, user: "Amit Patel", message: "Yes! Let's tackle binary trees today", time: "10:31 AM" },
  { id: 3, user: "Maya Johnson", message: "I've prepared some notes on tree traversals", time: "10:32 AM" },
  { id: 4, user: "You", message: "Great! Can you share them?", time: "10:33 AM" },
];

const sharedNotes = [
  {
    id: 1,
    title: "Binary Tree Traversal Guide",
    author: "Maya Johnson",
    date: "March 9, 2026",
    type: "PDF",
  },
  {
    id: 2,
    title: "Dynamic Programming Patterns",
    author: "Sarah Chen",
    date: "March 7, 2026",
    type: "Document",
  },
  {
    id: 3,
    title: "Graph Algorithms Cheatsheet",
    author: "Amit Patel",
    date: "March 5, 2026",
    type: "PDF",
  },
];

export default function StudyRoom() {
  const { groupId } = useParams();
  const [message, setMessage] = useState("");
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [activeTab, setActiveTab] = useState("chat");

  const handleSendMessage = () => {
    if (message.trim()) {
      // Would send message to backend
      setMessage("");
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Video/Whiteboard Area */}
          <div className="flex-1 bg-gray-900 relative">
            {/* Simulated Video Grid */}
            <div className="grid grid-cols-3 gap-4 p-4 h-full">
              {groupMembers.slice(0, 6).map((member) => (
                <div
                  key={member.id}
                  className="bg-gray-800 rounded-lg relative flex items-center justify-center overflow-hidden"
                >
                  {/* Avatar placeholder */}
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {member.avatar}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black bg-opacity-70 px-3 py-1 rounded text-white text-sm">
                    {member.name}
                  </div>
                  {member.status === "studying" && (
                    <Badge className="absolute top-3 right-3 bg-green-500">
                      Focused
                    </Badge>
                  )}
                </div>
              ))}
            </div>

            {/* Video Controls */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-3 bg-gray-800 px-6 py-3 rounded-full">
              <Button
                size="icon"
                variant={isMicOn ? "default" : "destructive"}
                onClick={() => setIsMicOn(!isMicOn)}
                className="rounded-full"
              >
                {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </Button>
              <Button
                size="icon"
                variant={isVideoOn ? "default" : "destructive"}
                onClick={() => setIsVideoOn(!isVideoOn)}
                className="rounded-full"
              >
                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </Button>
              <Button size="icon" variant="outline" className="rounded-full">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Bottom Info Bar */}
          <div className="bg-white border-t p-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">DSA Daily Practice</h2>
                <p className="text-sm text-gray-600">6 participants • Session started 23 minutes ago</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {timerMinutes}:00
                  </div>
                  <div className="text-xs text-gray-600">Focus Timer</div>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                >
                  {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-96 bg-white border-l flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full rounded-none border-b">
              <TabsTrigger value="chat" className="flex-1">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="members" className="flex-1">
                <Users className="w-4 h-4 mr-2" />
                Members
              </TabsTrigger>
              <TabsTrigger value="notes" className="flex-1">
                <FileText className="w-4 h-4 mr-2" />
                Notes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="flex-1 flex flex-col m-0 p-0">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className={msg.user === "You" ? "text-right" : ""}>
                    <div className="text-xs text-gray-500 mb-1">
                      {msg.user} • {msg.time}
                    </div>
                    <div
                      className={`inline-block px-4 py-2 rounded-lg ${
                        msg.user === "You"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button size="icon" onClick={handleSendMessage}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="members" className="flex-1 overflow-y-auto p-4 m-0">
              <div className="space-y-3">
                {groupMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {member.avatar}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{member.name}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              member.status === "online"
                                ? "bg-green-500"
                                : member.status === "studying"
                                ? "bg-orange-500"
                                : "bg-gray-400"
                            }`}
                          />
                          {member.status}
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="notes" className="flex-1 overflow-y-auto p-4 m-0">
              <div className="space-y-4">
                <Button className="w-full flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Create New Note
                </Button>

                <div className="space-y-3">
                  {sharedNotes.map((note) => (
                    <div key={note.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{note.title}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {note.type}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-3">
                        By {note.author} • {note.date}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
