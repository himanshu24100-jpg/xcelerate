import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard, Map, TableProperties, Menu, Shield, ChevronLeft, ChevronRight,
  Clock, Activity, MessageSquare, LogOut, User
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, desc: "Overview & Metrics" },
  { to: "/dashboard/map", label: "Map View", icon: Map, desc: "Spatial Analysis" },
  { to: "/dashboard/violations", label: "Register", icon: TableProperties, desc: "Violations & Reports" },
  { to: "/dashboard/complaints", label: "Complaints", icon: MessageSquare, desc: "Grievance Tracking" },
];

export const AppLayout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const { profile, userRole, signOut } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const currentPage = navItems.find(n => n.to === location.pathname);

  const roleLabel = userRole
    ? userRole.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())
    : "Officer";

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/15 backdrop-blur-[2px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar transition-all duration-200 ease-out lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          collapsed ? "w-[72px]" : "w-[256px]"
        )}
      >
        {/* Logo / Brand */}
        <div className={cn(
          "flex items-center border-b border-sidebar-border",
          collapsed ? "h-[60px] justify-center px-3" : "h-[60px] gap-3 px-5"
        )}>
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-sidebar-accent border border-sidebar-border">
            <Shield className="h-[18px] w-[18px] text-sidebar-primary" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <h1 className="text-[13px] font-bold text-sidebar-primary tracking-tight leading-none">
                CSIDC Monitor
              </h1>
              <p className="text-2xs text-sidebar-foreground/40 uppercase tracking-[0.16em] mt-0.5 leading-none">
                Land Compliance System
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className={cn("flex-1 py-5", collapsed ? "px-2.5" : "px-3")}>
          {!collapsed && (
            <p className="px-3 mb-3 text-2xs font-semibold uppercase tracking-[0.16em] text-sidebar-foreground/30">
              Navigation
            </p>
          )}
          <div className="space-y-1">
            {navItems.map(item => {
              const active = item.to === "/dashboard"
                ? location.pathname === "/dashboard"
                : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "group flex items-center rounded-lg transition-all duration-150",
                    collapsed ? "justify-center p-3" : "gap-3 px-3 py-2.5",
                    active
                      ? "bg-sidebar-accent text-sidebar-primary shadow-sm"
                      : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon className={cn(
                    "flex-shrink-0 transition-colors",
                    collapsed ? "h-5 w-5" : "h-[18px] w-[18px]",
                    active ? "text-sidebar-primary" : "text-sidebar-foreground/40 group-hover:text-sidebar-accent-foreground"
                  )} />
                  {!collapsed && (
                    <div className="min-w-0 flex-1">
                      <span className="text-[13px] font-semibold leading-none block">{item.label}</span>
                      <span className="text-2xs text-sidebar-foreground/35 leading-none block mt-1">
                        {item.desc}
                      </span>
                    </div>
                  )}
                  {active && !collapsed && (
                    <div className="h-1.5 w-1.5 rounded-full bg-sidebar-primary flex-shrink-0" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Collapse button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex items-center justify-center h-9 mx-3 mb-3 rounded-lg text-sidebar-foreground/30 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground/60 transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>

        {/* User info + system status */}
        <div className={cn(
          "border-t border-sidebar-border py-4 space-y-3",
          collapsed ? "px-3 text-center" : "px-5"
        )}>
          {/* User info */}
          {!collapsed && profile && (
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-accent border border-sidebar-border flex-shrink-0">
                <User className="h-3.5 w-3.5 text-sidebar-foreground/60" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-2xs font-semibold text-sidebar-foreground/70 truncate">
                  {profile.full_name}
                </p>
                <p className="text-2xs text-sidebar-foreground/30 truncate">{roleLabel}</p>
              </div>
              <button
                onClick={signOut}
                title="Sign out"
                className="rounded-lg p-1.5 text-sidebar-foreground/25 hover:text-sidebar-foreground/60 hover:bg-sidebar-accent/50 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {collapsed ? (
            <div className="flex flex-col items-center gap-2">
              <button onClick={signOut} title="Sign out" className="rounded-lg p-2 text-sidebar-foreground/30 hover:bg-sidebar-accent/50 transition-colors">
                <LogOut className="h-4 w-4" />
              </button>
              <div className="h-2 w-2 rounded-full bg-status-compliant animate-pulse" title="System Active" />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Activity className="h-3 w-3 text-status-compliant" />
              <span className="text-2xs font-semibold text-sidebar-foreground/50 uppercase tracking-[0.12em]">
                System Active
              </span>
            </div>
          )}
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top header bar */}
        <header className="flex h-[52px] items-center gap-3 border-b bg-card px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-muted-foreground hover:bg-secondary transition-colors lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            {currentPage && (
              <>
                <currentPage.icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm font-semibold text-foreground tracking-tight">
                  {currentPage.label}
                </span>
                <span className="hidden sm:inline text-2xs text-muted-foreground/60">
                  · {currentPage.desc}
                </span>
              </>
            )}
          </div>

          <div className="flex-1" />

          {/* Data source badge */}
          <div className="hidden md:flex items-center gap-1.5 rounded-lg bg-status-compliant-bg border border-status-compliant/10 px-2.5 py-1">
            <div className="h-1.5 w-1.5 rounded-full bg-status-compliant animate-pulse" />
            <span className="text-2xs text-status-compliant font-semibold">Live Data</span>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-secondary/70 px-3 py-1.5">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-2xs text-muted-foreground font-mono font-medium">
              Satellite: Google Maps + Sentinel-2
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
};
