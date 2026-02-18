import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  Coffee,
  Package,
  BarChart3,
  StickyNote,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Orders', icon: ShoppingCart, path: '/orders' },
  { label: 'Products', icon: Coffee, path: '/products' },
  { label: 'Inventory', icon: Package, path: '/inventory' },
  { label: 'Reports', icon: BarChart3, path: '/reports' },
  { label: 'Staff Notes', icon: StickyNote, path: '/notes' },
];

export default function AppSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      className={cn(
        'flex flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 min-h-screen relative',
        collapsed ? 'w-[72px]' : 'w-[240px]'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-sidebar-border">
        <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
          <Coffee className="w-5 h-5 text-accent-foreground" />
        </div>
        {!collapsed && (
          <span className="font-heading text-xl font-semibold text-sidebar-primary-foreground tracking-wide">
            Bleu
          </span>
        )}
      </div>

      {/* Shift Badge */}
      {!collapsed && user && (
        <div className="mx-4 mt-4 px-3 py-2 rounded-lg bg-sidebar-accent/60 text-xs font-medium text-sidebar-primary uppercase tracking-widest text-center">
          {user.shift} Shift
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 mt-4 px-3 space-y-1">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                active
                  ? 'bg-sidebar-accent text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/40 hover:text-sidebar-primary-foreground'
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="px-3 pb-4 border-t border-sidebar-border pt-4 mt-2">
        {!collapsed && user && (
          <div className="px-3 mb-3">
            <p className="text-sm font-medium text-sidebar-primary-foreground">{user.name}</p>
            <p className="text-xs text-sidebar-muted">{user.email}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-destructive/20 hover:text-destructive transition-colors w-full"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shadow-sm"
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>
    </aside>
  );
}
