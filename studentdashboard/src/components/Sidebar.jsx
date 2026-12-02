import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  CloudSun,
  Settings,
  LogOut,
  GraduationCap,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Students", path: "/students", icon: Users },
  { name: "Add Student", path: "/add-student", icon: UserPlus },
  { name: "Weather", path: "/weather", icon: CloudSun },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-black text-white max-md:w-20">
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
        <GraduationCap size={30} />
        <span className="text-xl font-bold max-md:hidden">StudentHub</span>
      </div>

      <nav className="flex-1 space-y-2 px-3 py-6">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-3 transition ${
                isActive
                  ? "bg-pink-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Icon size={20} />
            <span className="max-md:hidden">{name}</span>
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => alert("Logout is a UI demonstration")}
        className="m-3 flex items-center gap-3 rounded-lg px-3 py-3 text-slate-300 hover:bg-white/10"
      >
        <LogOut size={20} />
        <span className="max-md:hidden">Logout</span>
      </button>
    </aside>
  );
}

export default Sidebar;