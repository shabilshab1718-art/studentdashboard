import { Bell, Search, UserCircle } from "lucide-react";

function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 sm:px-8">
      <div className="flex w-full max-w-xs items-center gap-2 rounded-lg border px-3 py-2">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search StudentHub"
          className="w-full text-sm"
        />
      </div>

      <div className="ml-3 flex items-center gap-5">
        <button aria-label="Notifications">
          <Bell size={21} className="text-slate-700" />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={28} className="text-blue-600" />
          <span className="hidden text-sm font-semibold sm:block">
            Admin
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;