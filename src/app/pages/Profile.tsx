import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  User,
  MapPin,
  Mail,
  BookOpen,
  Award,
  TrendingUp,
  Clock,
  Calendar,
  Edit,
  Save,
} from "lucide-react";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex Thompson",
    email: "alex.thompson@email.com",
    location: "Mumbai, Maharashtra",
    bio: "Computer Science student passionate about algorithms and machine learning. Always looking for study partners to learn together!",
    college: "IIT Bombay",
    year: "3rd Year",
  });

  const stats = [
    { label: "Study Hours", value: "124", icon: Clock, color: "text-blue-600" },
    { label: "Study Groups", value: "3", icon: BookOpen, color: "text-green-600" },
    { label: "Sessions Attended", value: "47", icon: Calendar, color: "text-purple-600" },
    { label: "Day Streak", value: "15", icon: TrendingUp, color: "text-orange-600" },
  ];

  const achievements = [
    { title: "Early Adopter", description: "Joined in the first month", icon: "🚀" },
    { title: "Study Streak", description: "15 days continuous learning", icon: "🔥" },
    { title: "Team Player", description: "Active in 3+ study groups", icon: "👥" },
    { title: "Knowledge Sharer", description: "Shared 10+ notes", icon: "📚" },
  ];

  const domains = ["Data Structures & Algorithms", "Machine Learning", "Web Development"];

  const learningGoals = [
    { goal: "Master Dynamic Programming", progress: 65 },
    { goal: "Complete 100 LeetCode Problems", progress: 47 },
    { goal: "Build ML Portfolio Project", progress: 30 },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Would save to backend
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                AT
              </div>
              <div>
                {isEditing ? (
                  <div className="space-y-2">
                    <Input
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="text-2xl font-bold"
                    />
                  </div>
                ) : (
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h1>
                )}
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>
            </div>
            <Button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className="flex items-center gap-2"
            >
              {isEditing ? (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </>
              )}
            </Button>
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <div>
                <Label>Bio</Label>
                <Textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>College</Label>
                  <Input
                    value={profile.college}
                    onChange={(e) => setProfile({ ...profile, college: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Year</Label>
                  <Input
                    value={profile.year}
                    onChange={(e) => setProfile({ ...profile, year: e.target.value })}
                  />
                </div>
              </div>
            </div>
          ) : (
            <>
              <p className="text-gray-600 mb-4">{profile.bio}</p>
              <div className="flex gap-4 text-sm">
                <Badge variant="secondary">
                  <BookOpen className="w-3 h-3 mr-1" />
                  {profile.college}
                </Badge>
                <Badge variant="secondary">{profile.year}</Badge>
              </div>
            </>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-xs text-gray-500">{stat.label}</span>
              </div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="domains">
          <TabsList className="mb-6">
            <TabsTrigger value="domains">Learning Tribes</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
          </TabsList>

          <TabsContent value="domains">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">My Learning Tribes</h2>
              <div className="flex flex-wrap gap-3">
                {domains.map((domain) => (
                  <Badge key={domain} variant="outline" className="px-4 py-2 text-sm">
                    {domain}
                  </Badge>
                ))}
                <Button variant="outline" size="sm">
                  + Add Tribe
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="achievements">
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{achievement.icon}</div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{achievement.title}</h3>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="goals">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Learning Goals</h2>
                <Button>Add New Goal</Button>
              </div>
              <div className="space-y-6">
                {learningGoals.map((item) => (
                  <div key={item.goal}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{item.goal}</span>
                      <span className="text-sm text-gray-600">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}