import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Search, ShoppingCart, FileText, Video, BookOpen, Download } from "lucide-react";

const marketplaceItems = [
  {
    id: "course-dsa-advanced",
    type: "course",
    title: "Advanced DSA: Graph Algorithms Masterclass",
    tribe: "DSA Mastery - IIT Delhi",
    price: 250,
    rating: 4.9,
    sales: 342,
    description: "Complete guide to graph algorithms with 50+ problems and solutions.",
    preview: true,
  },
  {
    id: "research-ml-transformers",
    type: "research",
    title: "Transformer Architecture: Research Compilation",
    tribe: "ML Research Guild - Stanford",
    price: 150,
    rating: 4.8,
    sales: 189,
    description: "Curated research papers with annotations on transformer models.",
    preview: false,
  },
  {
    id: "quiz-react-advanced",
    type: "quiz",
    title: "React Hooks & Performance Quiz Pack",
    tribe: "Full-Stack Warriors - Mumbai",
    price: 50,
    rating: 4.7,
    sales: 567,
    description: "200+ quiz questions covering advanced React patterns.",
    preview: true,
  },
  {
    id: "video-system-design",
    type: "video",
    title: "System Design Interview Series (12 Hours)",
    tribe: "DSA Mastery - IIT Delhi",
    price: 400,
    rating: 5.0,
    sales: 234,
    description: "Complete system design preparation with real interview scenarios.",
    preview: true,
  },
  {
    id: "course-blockchain-solidity",
    type: "course",
    title: "Solidity Smart Contracts from Scratch",
    tribe: "Blockchain Builders - MIT",
    price: 350,
    rating: 4.9,
    sales: 156,
    description: "Build production-ready smart contracts with security best practices.",
    preview: true,
  },
  {
    id: "research-cybersec",
    type: "research",
    title: "Modern Penetration Testing Techniques",
    tribe: "Cyber Defense Force - Hyderabad",
    price: 200,
    rating: 4.8,
    sales: 98,
    description: "Latest methodologies and tools for ethical hacking.",
    preview: false,
  },
];

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [tcBalance] = useState(1250); // User's TC balance

  const filteredItems = marketplaceItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tribe.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === "all" || item.type === filterType;

    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="w-4 h-4" />;
      case "video":
        return <Video className="w-4 h-4" />;
      case "research":
        return <FileText className="w-4 h-4" />;
      case "quiz":
        return <Download className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    const colors = {
      course: "bg-blue-100 text-blue-700",
      video: "bg-purple-100 text-purple-700",
      research: "bg-green-100 text-green-700",
      quiz: "bg-orange-100 text-orange-700",
    };
    return colors[type as keyof typeof colors] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header with TC Balance */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Market-Exchange</h1>
            <p className="text-lg text-gray-600">
              Buy resources from tribes and third-party companies using Tribe Coins
            </p>
          </div>
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 px-6 py-4 rounded-xl">
            <div className="text-sm text-gray-600 mb-1">Your TC Balance</div>
            <div className="text-3xl font-bold text-amber-600">🪙 {tcBalance}</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search resources by title, tribe, or description..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <Tabs value={filterType} onValueChange={setFilterType}>
            <TabsList>
              <TabsTrigger value="all">All Resources</TabsTrigger>
              <TabsTrigger value="course">Courses</TabsTrigger>
              <TabsTrigger value="video">Videos</TabsTrigger>
              <TabsTrigger value="research">Research</TabsTrigger>
              <TabsTrigger value="quiz">Quiz Sheets</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Marketplace Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">{marketplaceItems.length}</div>
            <div className="text-sm text-gray-600">Total Resources</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">
              {marketplaceItems.reduce((sum, item) => sum + item.sales, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Sales</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">
              {marketplaceItems.filter((item) => item.type === "course").length}
            </div>
            <div className="text-sm text-gray-600">Courses</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="text-2xl font-bold text-blue-600">10-15%</div>
            <div className="text-sm text-gray-600">Platform Fee</div>
          </div>
        </div>

        {/* Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-32 flex items-center justify-center">
                <div className="text-white text-5xl opacity-50">
                  {getTypeIcon(item.type)}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <Badge className={`${getTypeBadge(item.type)} text-xs uppercase`}>
                    {item.type}
                  </Badge>
                  {item.preview && (
                    <Badge variant="outline" className="text-xs">
                      Preview Available
                    </Badge>
                  )}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{item.description}</p>

                <div className="text-xs text-gray-500 mb-3">
                  By <span className="font-semibold text-blue-600">{item.tribe}</span>
                </div>

                <div className="flex items-center justify-between mb-4 pb-3 border-b">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="font-bold text-gray-900">{item.rating}</span>
                    <span className="text-xs text-gray-500">({item.sales} sales)</span>
                  </div>
                  <div className="text-2xl font-bold text-amber-600">
                    🪙 {item.price}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 flex items-center justify-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Buy Now
                  </Button>
                  {item.preview && (
                    <Button variant="outline" size="sm">
                      Preview
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500 text-lg">No resources found matching your criteria.</p>
          </div>
        )}

        {/* Revenue Model Info */}
        <div className="mt-12 bg-blue-50 border-2 border-blue-200 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How the Marketplace Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">💰 Marketplace Tax</h3>
              <p className="text-sm text-gray-600">
                10-15% commission on inter-tribe resource sales helps sustain the platform
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">🔒 Transparent Ledger</h3>
              <p className="text-sm text-gray-600">
                All TC movements are recorded with full transparency in the tribe economy
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">🎯 Quality Verified</h3>
              <p className="text-sm text-gray-600">
                All resources are reviewed and verified by senior tribe members before listing
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
