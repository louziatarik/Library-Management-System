
import {
  BookOpen,
  LayoutDashboard,
  Library,
  Tags,
  BookMarked,
  Users,
  ShieldCheck,
  ChevronRight,
  LogOut
} from "lucide-react";

const menuItems = [
  { name: "Admin Dashboard", icon: LayoutDashboard },
  { name: "Manage Books", icon: Library },
  { name: "Manage Categories", icon: Tags },
  { name: "Manage Loans", icon: BookMarked },
  { name: "Manage Students", icon: Users }
];

export default function AdminSidebar({
  activePage,
  setActivePage,
  onGoHome,
  onLogout
}) {
  return (
    <aside className="w-64 shrink-0 min-h-screen bg-[#172B3A] border-r border-[#2B4658] flex flex-col">

      {/* LOGO */}
<div className="px-6 pt-8 pb-10">
  <button
    type="button"
    onClick={onGoHome}
    aria-label="Return to BookNest landing page"
    className="flex w-full items-center gap-3 rounded-2xl text-left transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F6E68]"
  >
          <div className="w-12 h-12 bg-[#2C9B91] rounded-2xl flex items-center justify-center">
            <BookOpen size={25} className="text-white" />
          </div>

          <div>
            <h1 className="text-xl font-extrabold text-white tracking-tight">
              BookNest
              <span className="text-[#2C9B91]">.</span>
            </h1>

            <p className="text-[10px] uppercase tracking-[2px] text-[#A9BBC3] font-bold">
              Administration
            </p>
                    </div>
        </button>
      </div>

      {/* NAVIGATION */}
      <div className="px-4 flex-1">
        <p className="px-4 mb-4 text-[11px] font-bold tracking-[2px] text-[#A9BBC3] uppercase">
          Admin Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.name;

            return (
              <button
                key={item.name}
                onClick={() => setActivePage(item.name)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? "bg-[#2C9B91] text-white shadow-sm"
                    : "text-[#C2D0D5] hover:bg-[#2B4658] hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} strokeWidth={2} />

                  <span className="text-sm font-semibold">
                    {item.name}
                  </span>
                </div>

                {isActive && <ChevronRight size={17} />}
              </button>
            );
          })}
        </nav>
      </div>

      {/* ADMIN INFO */}
      <div className="px-4 pb-5">
        <div className="bg-[#E5F0E9] rounded-2xl p-4 mb-6">
          <div className="w-10 h-10 bg-[#2C9B91] rounded-xl flex items-center justify-center mb-3">
            <ShieldCheck size={22} className="text-[#1F6E68]" />
          </div>

          <h3 className="text-sm font-bold text-[#172B3A]">
            Library Management
          </h3>

          <p className="text-xs text-[#647780] mt-2 leading-relaxed">
            Manage books, borrowing activity,
            and library members.
          </p>
        </div>

        {/* ACCOUNT */}
        <div className="border-t border-[#2B4658] pt-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2C9B91] flex items-center justify-center">
              <ShieldCheck size={20} className="text-[#1F6E68]" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white">
                Admin Account
              </p>

              <p className="text-xs text-[#A9BBC3]">
                Library Administrator
              </p>
            </div>

            <button type="button" onClick={onLogout} title="Log out" aria-label="Log out" className="text-[#C2D0D5] hover:text-red-400 transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
