import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Navbar } from "../components/Navbar";
import { Users, MessageCircle, Video, FileText, Clock, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wide">
              Maven-Forge
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Logic as Currency.<br />
              <span className="text-blue-600">Labor for Mastery.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Mavenry replaces the traditional "Teacher-Student" hierarchy with a high-impact <strong>Lead Architect-Apprentice</strong> model. Join specialized guilds, exchange labor for skills, and build your reputation through real projects.
            </p>
            <div className="flex gap-4">
              <Link to="/guilds">
                <Button size="lg" className="text-lg px-8">
                  Browse Guilds
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Start Your Journey
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwd29ya2luZyUyMHByb2plY3QlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3MzEzNzE2OHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Team collaboration"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Founding Principle */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Decentralized Apprenticeship & Meritocratic Exchange</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Join Sub-Tribes organized by University, State, or Domain. Learn through real-world projects, earn Tribe Coins, and build an immutable proof-of-work ledger that replaces traditional CVs.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Key Features
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Market-Exchange</h3>
            <p className="text-gray-600">
              A decentralized marketplace to exchange resources (videos, research papers, quiz sheets) hosted by tribes or third-party companies.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Guild Layout</h3>
            <p className="text-gray-600">
              A command center to join existing tribes or host new ones. Tribes are tagged by city, university, learning path, and country.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🪙</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Tribe Coins (TC)</h3>
            <p className="text-gray-600">
              A transparent, fiat-backed digital currency for all internal transactions. Every TC is backed 1:1 by real-world funds.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Freelance Sub</h3>
            <p className="text-gray-600">
              A merit-based hiring zone where companies or individuals can recruit directly from tribes based on verified project work.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Hire Portal</h3>
            <p className="text-gray-600">
              An institutional dashboard for companies to view "Tribal Value" based on active projects, historical performance, and verified skill logs.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Project Portals</h3>
            <p className="text-gray-600">
              Real-time visibility into ongoing projects the tribe is building. Track contributions and earn TC for your labor.
            </p>
          </div>
        </div>
      </section>

      {/* Four-Tier Structure */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Four-Tier Membership Hierarchy
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Every Tribe is built on a self-sustaining knowledge loop with four distinct tiers
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 rounded-xl">
              <div className="text-3xl mb-3">🧭</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Explorer</h3>
              <p className="text-gray-600 text-sm">
                Navigating the landscape; funding the system through capital/subscriptions.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-6 rounded-xl">
              <div className="text-3xl mb-3">📚</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Learner</h3>
              <p className="text-gray-600 text-sm">
                Actively executing modules; providing labor to Seniors in exchange for practical skills.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-6 rounded-xl">
              <div className="text-3xl mb-3">✍️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Contributor</h3>
              <p className="text-gray-600 text-sm">
                Peer-reviewers and content creators who maintain the "Tribe Inventory."
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-100 to-orange-200 p-6 rounded-xl">
              <div className="text-3xl mb-3">🏆</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Senior (Lead Architect)</h3>
              <p className="text-gray-600 text-sm">
                Professionals who drive projects and provide high-level strategic validation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TC Economy */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
            The Tribe Coin (TC) Economy
          </h2>
          <p className="text-lg text-gray-600 mb-8 text-center max-w-3xl mx-auto">
            Tribe Coins are backed 1:1 by real-world funds in a secure escrow account. All TC movements are recorded on a transparent double-entry ledger.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-bold text-gray-900 mb-3">💰 Buy Resources</h3>
              <p className="text-gray-600 text-sm">
                Purchase courses, videos, and research papers from the marketplace
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-bold text-gray-900 mb-3">🎯 Review Bounties</h3>
              <p className="text-gray-600 text-sm">
                Pay for Senior review and validation of your project work
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-bold text-gray-900 mb-3">💪 Sweat Equity</h3>
              <p className="text-gray-600 text-sm">
                Earn TC by contributing labor to tribe projects and helping Seniors
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Strategic Moat</h2>
            <div className="space-y-6 text-left">
              <div className="flex gap-4">
                <div className="text-3xl">🚀</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Scalability</h3>
                  <p className="opacity-90">
                    AI-First Audits remove the human bottleneck, allowing one Senior to mentor dozens of Learners.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl">📊</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Proof of Work</h3>
                  <p className="opacity-90">
                    The "Talent Ledger" provides recruiters with an immutable history of project contributions, rendering traditional CVs obsolete.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl">🤝</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Incentive Alignment</h3>
                  <p className="opacity-90">
                    Seniors stay because they gain a high-logic workforce; Learners stay because they gain a direct bridge to employment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Join the Guild?</h2>
          <p className="text-xl mb-8 opacity-90">
            Start your apprenticeship journey, earn Tribe Coins, and build an immutable proof-of-work ledger.
          </p>
          <Link to="/guilds">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8">
              Explore Guilds
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Users className="w-6 h-6" />
            <span className="text-xl font-bold">Mavenry</span>
          </div>
          <p className="text-gray-400">
            Building the future of community-powered learning.
          </p>
        </div>
      </footer>
    </div>
  );
}