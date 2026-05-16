import { useState } from "react";
import { Link, useParams } from "react-router";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Input } from "../components/ui/input";
import { Users, MapPin, Search, Plus, MessageCircle, TrendingUp, Folder, CheckCircle, Award } from "lucide-react";

const tribeData = {
  "data-structures": {
    name: "Data Structures & Algorithms",
    description: "Master the fundamentals of DSA for coding interviews and competitive programming. Learn from peers, practice together, and ace your technical interviews.",
    members: 2847,
    groups: 156,
  },
};

const studyGroups = [
  {
    id: "dsa-study-1",
    name: "DSA Daily Practice",
    description: "Daily problem solving sessions focusing on leetcode medium-hard problems.",
    members: 12,
    location: "Mumbai, Maharashtra",
    schedule: "Daily 6:00 PM - 8:00 PM",
    isPublic: true,
    tags: ["Competitive", "Interview Prep"],
  },
  {
    id: "dsa-beginner",
    name: "Beginners DSA Group",
    description: "Starting from scratch? Join us to build strong fundamentals together.",
    members: 24,
    location: "Bangalore, Karnataka",
    schedule: "Mon, Wed, Fri 7:00 PM",
    isPublic: true,
    tags: ["Beginner Friendly"],
  },
  {
    id: "dsa-college",
    name: "College Study Circle",
    description: "IIT Delhi students preparing for placements and competitive coding.",
    members: 8,
    location: "Delhi",
    schedule: "Flexible",
    isPublic: false,
    tags: ["College Group", "Private"],
  },
  {
    id: "dsa-weekend",
    name: "Weekend Warriors DSA",
    description: "For working professionals who want to sharpen their coding skills on weekends.",
    members: 18,
    location: "Pune, Maharashtra",
    schedule: "Sat, Sun 10:00 AM",
    isPublic: true,
    tags: ["Working Professionals"],
  },
  {
    id: "dsa-advanced",
    name: "Advanced Algorithms Study",
    description: "Deep dive into advanced topics: graph theory, dynamic programming, and more.",
    members: 15,
    location: "Hyderabad, Telangana",
    schedule: "Tue, Thu, Sat 8:00 PM",
    isPublic: true,
    tags: ["Advanced", "Competitive"],
  },
];

const topContributors = [
  { name: "Sarah Chen", contributions: 234, role: "Top Contributor", tier: "Senior" },
  { name: "Amit Patel", contributions: 189, role: "Active Member", tier: "Contributor" },
  { name: "Maya Johnson", contributions: 156, role: "Active Member", tier: "Contributor" },
  { name: "Rahul Kumar", contributions: 142, role: "Rising Star", tier: "Learner" },
];

const activeProjects = [
  {
    id: "proj-1",
    title: "LeetCode Hard Problems - Advanced DP",
    senior: "Sarah Chen",
    learners: 8,
    status: "In Progress",
    progress: 65,
    tcBounty: 150,
  },
  {
    id: "proj-2",
    title: "Graph Algorithms Implementation",
    senior: "Amit Patel",
    learners: 12,
    status: "In Progress",
    progress: 40,
    tcBounty: 200,
  },
  {
    id: "proj-3",
    title: "System Design Case Studies",
    senior: "Maya Johnson",
    learners: 6,
    status: "Review Phase",
    progress: 85,
    tcBounty: 180,
  },
];

const pendingReviews = [
  {
    id: "review-1",
    learner: "Rohan Gupta",
    project: "Binary Search Tree Implementation",
    submitted: "2 hours ago",
    tcBounty: 50,
  },
  {
    id: "review-2",
    learner: "Priya Sharma",
    project: "Dynamic Programming Solutions Pack",
    submitted: "5 hours ago",
    tcBounty: 75,
  },
  {
    id: "review-3",
    learner: "Vikram Mehta",
    project: "Graph Theory Problem Set",
    submitted: "1 day ago",
    tcBounty: 60,
  },
];

export default function TribeDetail() {
  const { tribeId } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("groups");

  const tribe = tribeData[tribeId as keyof typeof tribeData] || tribeData["data-structures"];

  const filteredGroups = studyGroups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold mb-4">{tribe.name}</h1>
            <p className="text-xl mb-6 opacity-90">{tribe.description}</p>
            <div className="flex items-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>{tribe.members.toLocaleString()} members</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <span>{tribe.groups} study groups</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Create */}
        <div className="flex gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search study groups by name, location, or description..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Study Group
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="projects">Project Portals</TabsTrigger>
            <TabsTrigger value="reviews">Review Portal</TabsTrigger>
            <TabsTrigger value="groups">Study Groups</TabsTrigger>
            <TabsTrigger value="contributors">Top Contributors</TabsTrigger>
          </TabsList>

          {/* Project Portals Tab */}
          <TabsContent value="projects">
            <div className="space-y-6">
              {activeProjects.map((project) => (
                <div key={project.id} className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Folder className="w-5 h-5 text-blue-600" />
                        <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                      </div>
                      <div className="text-sm text-gray-600 mb-3">
                        Lead Architect: <span className="font-semibold text-orange-600">{project.senior}</span>
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={project.status === "Review Phase" ? "border-green-600 text-green-600" : "border-blue-600 text-blue-600"}
                    >
                      {project.status}
                    </Badge>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-gray-900">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{project.learners} Learners</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-600 font-semibold">
                        🪙 {project.tcBounty} TC Bounty
                      </div>
                    </div>
                    <Button variant="outline">View Project</Button>
                  </div>
                </div>
              ))}
              <div className="text-center py-6">
                <Button className="flex items-center gap-2 mx-auto">
                  <Plus className="w-4 h-4" />
                  Start New Project
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Review Portal Tab */}
          <TabsContent value="reviews">
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Audit Gate - Senior Review</h3>
              <p className="text-sm text-gray-600">
                Learners seek validation from Seniors/Contributors. Submit your project work for review and earn TC upon approval.
              </p>
            </div>

            <div className="space-y-4">
              {pendingReviews.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{review.project}</h3>
                      <div className="text-sm text-gray-600">
                        Submitted by: <span className="font-semibold">{review.learner}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-amber-600 text-amber-600">
                      🪙 {review.tcBounty} TC
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      Submitted {review.submitted}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View Submission</Button>
                      <Button size="sm" className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Review
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center py-6">
              <Button variant="outline" className="flex items-center gap-2 mx-auto">
                <Award className="w-4 h-4" />
                Submit for Review
              </Button>
            </div>
          </TabsContent>

          {/* Study Groups Tab */}
          <TabsContent value="groups">
            <div className="grid lg:grid-cols-2 gap-6">
              {filteredGroups.map((group) => (
                <div key={group.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{group.name}</h3>
                    {!group.isPublic && (
                      <Badge variant="outline">Private</Badge>
                    )}
                  </div>

                  <p className="text-gray-600 mb-4">{group.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{group.members} members</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{group.location}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      📅 {group.schedule}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {group.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Link to={`/study-room/${group.id}`} className="flex-1">
                      <Button className="w-full">Join Group</Button>
                    </Link>
                    <Button variant="outline">View Details</Button>
                  </div>
                </div>
              ))}
            </div>

            {filteredGroups.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500 text-lg mb-4">No study groups found matching your search.</p>
                <Button className="flex items-center gap-2 mx-auto">
                  <Plus className="w-4 h-4" />
                  Create a New Group
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="contributors">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {topContributors.map((contributor, index) => (
                <div
                  key={contributor.name}
                  className={`p-6 flex items-center justify-between ${
                    index !== topContributors.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{contributor.name}</h3>
                      <p className="text-sm text-gray-600">{contributor.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-blue-600">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-bold">{contributor.contributions}</span>
                    </div>
                    <p className="text-xs text-gray-500">contributions</p>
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