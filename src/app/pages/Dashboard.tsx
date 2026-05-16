import { useState } from "react";
import { Link } from "react-router";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Users, MessageCircle, Calendar, TrendingUp, Clock, Award, Coins } from "lucide-react";

const myGroups = [
  {
    id: "dsa-study-1",
    name: "DSA Daily Practice",
    tribe: "Data Structures & Algorithms",
    members: 12,
    lastActive: "2 hours ago",
    unreadMessages: 5,
    nextSession: "Today at 6:00 PM",
  },
  {
    id: "ml-cohort-2",
    name: "ML Cohort March 2026",
    tribe: "Machine Learning",
    members: 24,
    lastActive: "5 minutes ago",
    unreadMessages: 23,
    nextSession: "Tomorrow at 10:00 AM",
  },
  {
    id: "web-dev-project",
    name: "Full Stack Project Team",
    tribe: "Web Development",
    members: 8,
    lastActive: "1 day ago",
    unreadMessages: 0,
    nextSession: "Friday at 4:00 PM",
  },
];

const studySessions = [
  {
    id: "session-1",
    title: "Binary Trees Deep Dive",
    group: "DSA Daily Practice",
    time: "Today at 6:00 PM",
    duration: "2 hours",
    participants: 8,
  },
  {
    id: "session-2",
    title: "Neural Networks Basics",
    group: "ML Cohort March 2026",
    time: "Tomorrow at 10:00 AM",
    duration: "3 hours",
    participants: 18,
  },
  {
    id: "session-3",
    title: "React Hooks Workshop",
    group: "Full Stack Project Team",
    time: "Friday at 4:00 PM",
    duration: "2.5 hours",
    participants: 6,
  },
];

const recentActivity = [
  {
    id: "act-1",
    user: "Sarah Chen",
    action: "shared notes on Dynamic Programming",
    group: "DSA Daily Practice",
    time: "2 hours ago",
  },
  {
    id: "act-2",
    user: "Amit Patel",
    action: "started a study session",
    group: "ML Cohort March 2026",
    time: "3 hours ago",
  },
  {
    id: "act-3",
    user: "Maya Johnson",
    action: "completed 50 study hours milestone",
    group: "Full Stack Project Team",
    time: "1 day ago",
  },
  {
    id: "act-4",
    user: "Rahul Kumar",
    action: "asked a question about Transformers",
    group: "ML Cohort March 2026",
    time: "1 day ago",
  },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("groups");
  const [tcBalance] = useState(1250);
  const [userTier] = useState("Learner");
  const [projectsCompleted] = useState(12);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header with Tier and TC */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">My Dashboard</h1>
            <p className="text-lg text-gray-600">
              Track your apprenticeship journey and tribe contributions.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-200 px-6 py-4 rounded-xl">
              <div className="text-sm text-gray-600 mb-1">Current Tier</div>
              <div className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                📚 {userTier}
              </div>
            </div>
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 px-6 py-4 rounded-xl">
              <div className="text-sm text-gray-600 mb-1">TC Balance</div>
              <div className="text-2xl font-bold text-amber-600 flex items-center gap-2">
                <Coins className="w-6 h-6" />
                {tcBalance}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">My Tribes</h3>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">3</p>
            <p className="text-sm text-green-600 mt-1">Active</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Projects</h3>
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{projectsCompleted}</p>
            <p className="text-sm text-gray-500 mt-1">Completed</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Labor Hours</h3>
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">47</p>
            <p className="text-sm text-gray-500 mt-1">This month</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">TC Earned</h3>
              <Coins className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">450</p>
            <p className="text-sm text-green-600 mt-1">+120 this week</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Streak</h3>
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">15</p>
            <p className="text-sm text-orange-600 mt-1">Days 🔥</p>
          </div>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="groups">My Groups</TabsTrigger>
            <TabsTrigger value="sessions">Upcoming Sessions</TabsTrigger>
            <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="groups">
            <div className="grid gap-6">
              {myGroups.map((group) => (
                <div key={group.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{group.name}</h3>
                      <p className="text-sm text-gray-600">{group.tribe}</p>
                    </div>
                    {group.unreadMessages > 0 && (
                      <Badge className="bg-red-500">{group.unreadMessages} new</Badge>
                    )}
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{group.members} members</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>Active {group.lastActive}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{group.nextSession}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Link to={`/study-room/${group.id}`} className="flex-1">
                      <Button className="w-full">Enter Study Room</Button>
                    </Link>
                    <Button variant="outline" className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      Chat
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sessions">
            <div className="grid gap-6">
              {studySessions.map((session) => (
                <div key={session.id} className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{session.title}</h3>
                      <p className="text-sm text-gray-600">{session.group}</p>
                    </div>
                    <Badge variant="outline" className="border-blue-600 text-blue-600">
                      Scheduled
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{session.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{session.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{session.participants} participants</span>
                    </div>
                  </div>

                  <Button className="w-full">Join Session</Button>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity">
            <div className="bg-white rounded-xl shadow-md">
              {recentActivity.map((activity, index) => (
                <div
                  key={activity.id}
                  className={`p-6 ${index !== recentActivity.length - 1 ? 'border-b' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900">
                        <span className="font-semibold">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">{activity.group}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}