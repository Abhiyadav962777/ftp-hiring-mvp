import { Briefcase, LayoutDashboard, UserPlus } from 'lucide-react';

const navItems = [
  { id: 'jobs',     label: 'Jobs',      icon: Briefcase },
  { id: 'register', label: 'Register',  icon: UserPlus },
  { id: 'admin',    label: 'Admin',     icon: LayoutDashboard },
];

export default function Navbar({ currentPage, onNavigate }) {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => onNavigate('jobs')}
          className="flex items-center gap-2 font-bold text-xl text-brand-700 tracking-tight"
        >
          <Briefcase className="w-6 h-6 text-brand-600" />
          FTP Hiring
        </button>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${currentPage === id
                  ? 'bg-brand-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
