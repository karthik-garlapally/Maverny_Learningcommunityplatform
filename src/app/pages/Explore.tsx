import { useState } from "react";
import { Link } from "react-router";
import { Navbar } from "../components/Navbar";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Search, Users, TrendingUp, Plus } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const tribes = [
  {
    id: "data-structures",
    name: "Data Structures & Algorithms",
    description: "Master the fundamentals of DSA for coding interviews and competitive programming.",
    members: 2847,
    groups: 156,
    trending: true,
    image: "https://images.unsplash.com/photo-1738255654134-1877cb984a8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGxhcHRvcCUyMGNvZGUlMjBzY3JlZW58ZW58MXx8fHwxNzczMTM3MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    description: "Learn ML algorithms, deep learning, and AI applications from scratch.",
    members: 3421,
    groups: 203,
    trending: true,
    image: "https://images.unsplash.com/photo-1738255654134-1877cb984a8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGxhcHRvcCUyMGNvZGUlMjBzY3JlZW58ZW58MXx8fHwxNzczMTM3MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "upsc-preparation",
    name: "UPSC Preparation",
    description: "Comprehensive preparation resources for UPSC civil services examination.",
    members: 5623,
    groups: 412,
    trending: true,
    image: "https://images.unsplash.com/photo-1739858446889-b20d63614d73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoZW1hdGljcyUyMHN0dWR5JTIwbm90ZXN8ZW58MXx8fHwxNzczMTM3MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "ui-ux-design",
    name: "UI/UX Design",
    description: "Learn user interface design, user experience principles, and design thinking.",
    members: 1892,
    groups: 98,
    trending: false,
    image: "https://images.unsplash.com/photo-1596749853719-e6aa1dc2eabe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB3b3Jrc3BhY2UlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NzMxMzM0MjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "competitive-programming",
    name: "Competitive Programming",
    description: "Practice coding problems and participate in programming contests together.",
    members: 2134,
    groups: 124,
    trending: false,
    image: "https://images.unsplash.com/photo-1738255654134-1877cb984a8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGxhcHRvcCUyMGNvZGUlMjBzY3JlZW58ZW58MXx8fHwxNzczMTM3MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "web-development",
    name: "Web Development",
    description: "Full-stack web development with modern frameworks and technologies.",
    members: 4521,
    groups: 267,
    trending: true,
    image: "https://images.unsplash.com/photo-1738255654134-1877cb984a8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGxhcHRvcCUyMGNvZGUlMjBzY3JlZW58ZW58MXx8fHwxNzczMTM3MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "data-science",
    name: "Data Science",
    description: "Learn data analysis, statistics, and visualization techniques.",
    members: 3156,
    groups: 189,
    trending: false,
    image: "https://images.unsplash.com/photo-1738255654134-1877cb984a8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGxhcHRvcCUyMGNvZGUlMjBzY3JlZW58ZW58MXx8fHwxNzczMTM3MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "jee-preparation",
    name: "JEE Preparation",
    description: "Joint Entrance Examination preparation for engineering aspirants.",
    members: 6234,
    groups: 478,
    trending: true,
    image: "https://images.unsplash.com/photo-1739858446889-b20d63614d73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoZW1hdGljcyUyMHN0dWR5JTIwbm90ZXN8ZW58MXx8fHwxNzczMTM3MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
];

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTribes = tribes.filter(tribe =>
    tribe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tribe.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Learning Tribes</h1>
          <p className="text-lg text-gray-600 mb-8">
            Discover communities of learners studying the same topics as you. Join a tribe to connect with your learning community.
          </p>

          {/* Search Bar */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search tribes..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Tribe
            </Button>
          </div>
        </div>

        {/* Trending Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-orange-500" />
            <h2 className="text-2xl font-bold text-gray-900">Trending Tribes</h2>
          </div>
        </div>

        {/* Domains Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTribes.map((tribe) => (
            <Link key={tribe.id} to={`/tribe/${tribe.id}`}>
              <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden h-full">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={tribe.image}
                    alt={tribe.name}
                    className="w-full h-full object-cover"
                  />
                  {tribe.trending && (
                    <Badge className="absolute top-3 right-3 bg-orange-500">
                      Trending
                    </Badge>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tribe.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{tribe.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{tribe.members.toLocaleString()} members</span>
                    </div>
                    <div>
                      {tribe.groups} groups
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredTribes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tribes found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}