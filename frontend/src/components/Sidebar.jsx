import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Settings,
  BarChart3
} from "lucide-react";

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-8">
        NotifyX
      </h1>

      <nav className="space-y-4">

        <Link
          to="/"
          className="flex items-center gap-3 hover:text-blue-400"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        <Link
          to="/preferences"
          className="flex items-center gap-3 hover:text-blue-400"
        >
          <Settings size={20} />
          Preferences
        </Link>

        <Link
          to="/analytics"
          className="flex items-center gap-3 hover:text-blue-400"
        >
          <BarChart3 size={20} />
          Analytics
        </Link>

      </nav>
    </div>
  );
}

export default Sidebar;