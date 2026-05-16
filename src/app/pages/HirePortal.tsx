import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Search, Users, TrendingUp, Award, Briefcase, CheckCircle } from "lucide-react";

const tribes = [
  {
    id: "dsa-iit-delhi",
    name: "DSA Mastery - IIT Delhi",
    domain: "Data Structures & Algorithms",
    tribalValue: 4.8,
    members: 156,
    activeLearners: 89,
    seniors: 12,
    completedProjects: 142,
    avgProjectScore: 4.7,
    topSkills: ["C++", "Python", "Algorithm Design", "Problem Solving"],
    recentHires: 23,
  },
  {
    id: "ml-stanford",
    name: "ML Research Guild - Stanford",
    domain: "Machine Learning",
    tribalValue: 4.9,
    members: 234,
    activeLearners: 145,
    seniors: 28,
    completedProjects: 98,
    avgProjectScore: 4.8,
    topSkills: ["PyTorch", "TensorFlow", "Research", "Deep Learning"],
    recentHires: 34,
  },
  {
    id: "web-dev-mumbai",
    name: "Full-Stack Warriors - Mumbai",
    domain: "Web Development",
    tribalValue: 4.6,
    members: 312,
    activeLearners: 201,
    seniors: 35,
    completedProjects: 267,
    avgProjectScore: 4.5,
    topSkills: ["React", "Node.js", "MongoDB", "AWS"],
    recentHires: 56,
  },
  {
    id: "blockchain-mit",
    name: "Blockchain Builders - MIT",
    domain: "Blockchain",
    tribalValue: 4.7,
    members: 189,
    activeLearners: 112,
    seniors: 22,
    completedProjects: 74,
    avgProjectScore: 4.6,
    topSkills: ["Solidity", "Web3", "Smart Contracts", "DeFi"],
    recentHires: 18,
  },
];

const topTalent = [
  {
    id: "learner-1",
    name: "Arjun Sharma",
    tier: "Contributor",
    tribe: "DSA Mastery - IIT Delhi",
    projectsCompleted: 45,
    avgScore: 4.9,
    topSkills: ["C++", "Dynamic Programming", "Graphs"],
    talentScore: 96,
    verified: true,
  },
  {
    id: "learner-2",
    name: "Priya Patel",
    tier: "Senior",
    tribe: "ML Research Guild - Stanford",
    projectsCompleted: 67,
    avgScore: 4.8,
    topSkills: ["PyTorch", "Computer Vision", "NLP"],
    talentScore: 98,
    verified: true,
  },
  {
    id: "learner-3",
    name: "Rahul Kumar",
    tier: "Contributor",
    tribe: "Full-Stack Warriors - Mumbai",
    projectsCompleted: 52,
    avgScore: 4.7,
    topSkills: ["React", "Node.js", "System Design"],
    talentScore: 94,
    verified: true,
  },
  {
    id: "learner-4",
    name: "Sarah Chen",
    tier: "Senior",
    tribe: "Blockchain Builders - MIT",
    projectsCompleted: 38,
    avgScore: 4.9,
    topSkills: ["Solidity", "DeFi", "Security"],
    talentScore: 97,
    verified: true,
  },
];

export default function HirePortal() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("tribes");

  const filteredTribes = tribes.filter(
    (tribe) =>
      tribe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tribe.domain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTalent = topTalent.filter(
    (person) =>
      person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      person.tribe.toLowerCase().includes(searchQuery.toLowerCase()) ||
      person.topSkills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">Hire Portal</h1>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Institutional dashboard to view Tribal Value, verified skill logs, and recruit top talent based on real project work.
          </p>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search tribes, talent, or skills..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">{tribes.length}</div>
            <div className="text-sm text-gray-600">Active Tribes</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">
              {tribes.reduce((sum, t) => sum + t.members, 0)}
            </div>
            <div className="text-sm text-gray-600">Available Talent</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">
              {tribes.reduce((sum, t) => sum + t.completedProjects, 0)}
            </div>
            <div className="text-sm text-gray-600">Verified Projects</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">
              {tribes.reduce((sum, t) => sum + t.recentHires, 0)}
            </div>
            <div className="text-sm text-gray-600">Recent Hires (30d)</div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="tribes">Browse Tribes</TabsTrigger>
            <TabsTrigger value="talent">Top Talent</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
          </TabsList>

          {/* Tribes Tab */}
          <TabsContent value="tribes">
            <div className="space-y-6">
              {filteredTribes.map((tribe) => (
                <div
                  key={tribe.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{tribe.name}</h3>
                      <Badge variant="secondary" className="mb-3">
                        {tribe.domain}
                      </Badge>
                    </div>
                    <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 px-4 py-2 rounded-xl">
                      <div className="text-xs text-gray-600 mb-1">Tribal Value</div>
                      <div className="text-2xl font-bold text-amber-600 flex items-center gap-1">
                        <TrendingUp className="w-5 h-5" />
                        {tribe.tribalValue}
                      </div>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 pb-4 border-b">
                    <div>
                      <div className="text-lg font-bold text-gray-900">{tribe.members}</div>
                      <div className="text-xs text-gray-500">Total Members</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-600">{tribe.activeLearners}</div>
                      <div className="text-xs text-gray-500">Active Learners</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-orange-600">{tribe.seniors}</div>
                      <div className="text-xs text-gray-500">Seniors</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-600">{tribe.completedProjects}</div>
                      <div className="text-xs text-gray-500">Completed Projects</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">{tribe.avgProjectScore}</div>
                      <div className="text-xs text-gray-500">Avg Project Score</div>
                    </div>
                  </div>

                  {/* Top Skills */}
                  <div className="mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-2">Top Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {tribe.topSkills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Hiring Stats */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 inline mr-1 text-green-600" />
                      {tribe.recentHires} successful hires in the last 30 days
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline">View Project History</Button>
                      <Button>Contact Tribe</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Top Talent Tab */}
          <TabsContent value="talent">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredTalent.map((person) => (
                <div
                  key={person.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                        {person.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                          {person.verified && (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                        <Badge variant="secondary" className="text-xs mb-1">
                          {person.tier}
                        </Badge>
                        <div className="text-sm text-gray-600">{person.tribe}</div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 px-3 py-1 rounded-lg">
                      <div className="text-xs text-gray-600">Talent Score</div>
                      <div className="text-xl font-bold text-green-600">{person.talentScore}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b">
                    <div>
                      <div className="text-sm font-bold text-gray-900">{person.projectsCompleted}</div>
                      <div className="text-xs text-gray-500">Projects Completed</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-amber-600 flex items-center gap-1">
                        ★ {person.avgScore}
                      </div>
                      <div className="text-xs text-gray-500">Average Score</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-2">Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {person.topSkills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1">View Profile</Button>
                    <Button className="flex-1">Contact</Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Pricing Tab */}
          <TabsContent value="pricing">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-md p-8">
                <div className="text-center mb-6">
                  <Award className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Discovery Fee</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-2">₹25,000</div>
                  <div className="text-sm text-gray-600">per successful hire</div>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Access to verified project logs</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Full talent ledger history</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Direct tribe contact</span>
                  </li>
                </ul>
                <Button className="w-full">Get Started</Button>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl shadow-md p-8">
                <div className="text-center mb-6">
                  <Users className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Institutional SaaS</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-2">₹5L/year</div>
                  <div className="text-sm text-gray-600">for universities</div>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Reputation dashboard</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Student progress tracking</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Custom tribe creation</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Analytics & reporting</span>
                  </li>
                </ul>
                <Button className="w-full">Contact Sales</Button>
              </div>

              <div className="bg-white rounded-xl shadow-md p-8">
                <div className="text-center mb-6">
                  <Briefcase className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Squad Hire</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-2">Custom</div>
                  <div className="text-sm text-gray-600">bulk hiring</div>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Hire complete verified squads</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Pre-validated team synergy</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Volume discounts</span>
                  </li>
                </ul>
                <Button className="w-full">Request Quote</Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
