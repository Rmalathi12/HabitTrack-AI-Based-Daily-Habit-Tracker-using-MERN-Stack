import { createBrowserRouter } from "react-router";
import Goals from "../pages/Goals";
import HomePage from "../pages/HomePage";
// import MindFulNessPage from "../pages/MindFulNessPage";
// import HealthFitnessPage from "../pages/HealthFitnessPage";
// import ProductivityPage from "./../pages/ProductivityPage";
// import LearningPage from "../pages/LearingPage";
// import CreativityPage from "../pages/CreativityPage";
// import SocialFamilyPage from "../pages/SocialFamilyPage"
// import HabitsSelectionPage from "../pages/HabitsSelectionPage";
import HabitsPage from "../pages/HabitsPage";
import Dashboard from "../pages/DashBoard";
import AddHabitPage from "../pages/AddHabitPage";
import CalendarPage from "../pages/CalenderPage";
import ProfileDropdown from "../pages/Profile";
import Settings from "../pages/Settings";
import Analytics from "../pages/Analytics";

// router config
const AppRouter = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/goals",
    element: <Goals />,
  },
  {
    path: "/habits",
    element: <HabitsPage />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  { path: "/add-habit", element: <AddHabitPage /> },
  { path: "/calendar", element: <CalendarPage /> },
  { path: "/profile", element: <ProfileDropdown /> },
  { path: "/settings", element: <Settings /> },
  { path: "/analytics", element: <Analytics /> },
  { path: "/add-habit", element: <AddHabitPage /> },
  // {
  //   path: "/mindfulness",
  //   element: <MindFulNessPage />,
  // },
  // {
  //   path: "/productivity",
  //   element: <ProductivityPage />,
  // },

  // {
  //   path: "/learning",
  //   element: <LearningPage />,
  // },
  // {
  //   path: "/creativity",
  //   element: <CreativityPage />,
  // },
  // {
  //   path: "/social-family",
  //   element: <SocialFamilyPage />,
  // },
  // { path: "/main", element: <HabitsSelectionPage /> },
]);

export default AppRouter;
