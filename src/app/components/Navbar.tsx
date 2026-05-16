import { Link, useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Users, Search, BookOpen, User, LogOut } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Mock auth state

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-blue-600">
          <Users className="w-6 h-6" />
          <span>Mavenry</span>
        </Link>

        <div className="flex items-center gap-6">
          {isLoggedIn ? (
            <>
              <Link to="/explore" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
                <Search className="w-4 h-4" />
                <span className="font-medium">Explore</span>
              </Link>
              <Link to="/dashboard" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
                <BookOpen className="w-4 h-4" />
                <span className="font-medium">My Groups</span>
              </Link>
              <Link to="/profile" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
                <User className="w-4 h-4" />
                <span className="font-medium">Profile</span>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="flex items-center gap-2">
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </Button>
            </>
          ) : (
            <>
              <Link to="/explore">
                <Button variant="ghost">Explore</Button>
              </Link>
              <Button onClick={() => setIsLoggedIn(true)}>Sign In</Button>
            </>
          )}
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/guilds" className="text-gray-600 hover:text-blue-600 transition-colors">
            Guilds
          </Link>
          <Link to="/marketplace" className="text-gray-600 hover:text-blue-600 transition-colors">
            Marketplace
          </Link>
          <Link to="/hire" className="text-gray-600 hover:text-blue-600 transition-colors">
            Hire Portal
          </Link>
          <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 transition-colors">
            Dashboard
          </Link>
          <Link to="/profile" className="text-gray-600 hover:text-blue-600 transition-colors">
            Profile
          </Link>
        </nav>
      </div>
    </nav>
  );
}