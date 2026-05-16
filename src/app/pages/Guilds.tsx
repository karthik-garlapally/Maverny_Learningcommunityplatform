import { useState } from "react";
import { Link } from "react-router";
import { Navbar } from "../components/Navbar";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Search, Users, MapPin, GraduationCap, Plus, TrendingUp } from "lucide-react";

const tribes = [
  {
    id: "dsa-iit-delhi",
    name: "DSA Mastery - IIT Delhi",
    description: "Elite competitive programming tribe for placement preparation and ICPC training.",
    members: 156,
    activeLearners: 89,
    seniors: 12,
    city: "Delhi",
    university: "IIT Delhi",
    domain: "Data Structures & Algorithms",
    country: "India",
    tribalValue: 4.8,
    activeProjects: 24,
  },
  {
    id: "ml-stanford",
    name: "ML Research Guild - Stanford",
    description: "Advanced machine learning research and real-world AI project implementation.",
    members: 234,
    activeLearners: 145,
    seniors: 28,
    city: "Palo Alto",
    university: "Stanford University",
    domain: "Machine Learning",
    country: "USA",
    tribalValue: 4.9,
    activeProjects: 18,
  },
  {
    id: "web-dev-mumbai",
    name: "Full-Stack Warriors - Mumbai",
    description: "Build production-grade web applications with MERN stack and modern frameworks.",
    members: 312,
    activeLearners: 201,
    seniors: 35,
    city: "Mumbai",
    university: "Open to All",
    domain: "Web Development",
    country: "India",
    tribalValue: 4.6,
    activeProjects: 42,
  },
  {
    id: "blockchain-mit",
    name: "Blockchain Builders - MIT",
    description: "Decentralized systems, smart contracts, and cryptocurrency development.",
    members: 189,
    activeLearners: 112,
    seniors: 22,
    city: "Cambridge",
    university: "MIT",
    domain: "Blockchain",
    country: "USA",
    tribalValue: 4.7,
    activeProjects: 15,
  },
  {
    id: "uiux-bangalore",
    name: "Design Collective - Bangalore",
    description: "User experience design, visual design, and product thinking for modern applications.",
    members: 267,
    activeLearners: 178,
    seniors: 31,
    city: "Bangalore",
    university: "Open to All",
    domain: "UI/UX Design",
    country: "India",
    tribalValue: 4.5,
    activeProjects: 33,
  },
  {
    id: "cybersec-hyderabad",
    name: "Cyber Defense Force - Hyderabad",
    description: "Ethical hacking, penetration testing, and security engineering fundamentals.",
    members: 143,
    activeLearners: 92,
    seniors: 18,
    city: "Hyderabad",
    university: "Open to All",
    domain: "Cybersecurity",
    country: "India",
    tribalValue: 4.7,
    activeProjects: 12,
  },
];

export default function Guilds() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDomain, setFilterDomain] = useState("all");
  const [filterCountry, setFilterCountry] = useState("all");

  const filteredTribes = tribes.filter((tribe) => {
    const matchesSearch =
      tribe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tribe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tribe.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tribe.university.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDomain = filterDomain === "all" || tribe.domain === filterDomain;
    const matchesCountry = filterCountry === "all" || tribe.country === filterCountry;

    return matchesSearch && matchesDomain && matchesCountry;
  });

  const domains = [...new Set(tribes.map((t) => t.domain))];
  const countries = [...new Set(tribes.map((t) => t.country))];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Guild Layout</h1>
          <p className="text-lg text-gray-600 mb-8">
            Browse specialized tribes tagged by city, university, learning path, and country. Join a guild or create your own.
          </p>

          {/* Search and Filters */}
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search tribes by name, city, or university..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Host New Tribe
              </Button>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Domain:</span>
                <select
                  value={filterDomain}
                  onChange={(e) => setFilterDomain(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
                >
                  <option value="all">All Domains</option>
                  {domains.map((domain) => (
                    <option key={domain} value={domain}>
                      {domain}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Country:</span>
                <select
                  value={filterCountry}
                  onChange={(e) => setFilterCountry(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
                >
                  <option value="all">All Countries</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">{tribes.length}</div>
            <div className="text-sm text-gray-600">Active Tribes</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">
              {tribes.reduce((sum, t) => sum + t.members, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Members</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">
              {tribes.reduce((sum, t) => sum + t.activeProjects, 0)}
            </div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">
              {tribes.reduce((sum, t) => sum + t.seniors, 0)}
            </div>
            <div className="text-sm text-gray-600">Lead Architects</div>
          </div>
        </div>

        {/* Tribes Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredTribes.map((tribe) => (
            <div key={tribe.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{tribe.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{tribe.description}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-amber-600" />
                    <span className="font-bold text-amber-600">{tribe.tribalValue}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    <MapPin className="w-3 h-3 mr-1" />
                    {tribe.city}, {tribe.country}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    <GraduationCap className="w-3 h-3 mr-1" />
                    {tribe.university}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {tribe.domain}
                  </Badge>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-3 mb-4 pb-4 border-b">
                  <div>
                    <div className="text-sm font-bold text-gray-900">{tribe.members}</div>
                    <div className="text-xs text-gray-500">Members</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-blue-600">{tribe.activeLearners}</div>
                    <div className="text-xs text-gray-500">Learners</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-orange-600">{tribe.seniors}</div>
                    <div className="text-xs text-gray-500">Seniors</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-purple-600">{tribe.activeProjects}</div>
                    <div className="text-xs text-gray-500">Projects</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link to={`/tribe/${tribe.id}`} className="flex-1">
                    <Button className="w-full">View Tribe</Button>
                  </Link>
                  <Button variant="outline">Quick Join</Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTribes.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500 text-lg mb-4">No tribes found matching your criteria.</p>
            <Button className="flex items-center gap-2 mx-auto">
              <Plus className="w-4 h-4" />
              Host a New Tribe
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
