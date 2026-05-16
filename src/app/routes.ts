import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Guilds from "./pages/Guilds";
import Marketplace from "./pages/Marketplace";
import HirePortal from "./pages/HirePortal";
import Dashboard from "./pages/Dashboard";
import TribeDetail from "./pages/TribeDetail";
import StudyRoom from "./pages/StudyRoom";
import Profile from "./pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/explore",
    Component: Explore,
  },
  {
    path: "/guilds",
    Component: Guilds,
  },
  {
    path: "/marketplace",
    Component: Marketplace,
  },
  {
    path: "/hire",
    Component: HirePortal,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/tribe/:tribeId",
    Component: TribeDetail,
  },
  {
    path: "/study-room/:groupId",
    Component: StudyRoom,
  },
  {
    path: "/profile",
    Component: Profile,
  },
]);