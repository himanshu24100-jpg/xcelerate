import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Map, TableProperties, Menu, X, Shield, ChevronLeft,
  Clock, Dot
} from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, description: "Overview & metrics" },
  { to: "/map", label: "Map View", icon: Map, description: "Spatial monitoring" },
  { to: "/violations", label: "Violations", icon: TableProperties, description: "Table & reports" },
];

export const AppLayout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar transition-all duration-200 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          collapsed ? "w-[68px]" : "w-[260px]"
        )}
      >
        {/* Logo area */}
        <div className={cn(
          "flex items-center border-b border-sidebar-border",
          collapsed ? "h-16 justify-center px-2" : "h-16 gap-3 px-5"
        )}>
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-sidebar-accent border border-sidebar-border">
            <Shield className="h-4.5 w-4.5 text-sidebar-primary" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <h1 className="text-[13px] font-bold text-sidebar-primary tracking-tight leading-tight">
                CSIDC Monitor
              </h1>
              <p className="text-[10px] text-sidebar-foreground/50 uppercase tracking-[0.15em] leading-tight">
                Land Compliance System
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className={cn("flex-1 py-4", collapsed ? "px-2" : "px-3")}>
          {!collapsed && (
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-sidebar-foreground/40">
              Navigation
            </p>
          )}
          <div className="space-y-0.5">
            {navItems.map(item => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "group flex items-center rounded-md transition-colors",
                    collapsed ? "justify-center p-2.5" : "gap-3 px-3 py-2.5",
                    active
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon className={cn(
                    "flex-shrink-0 transition-colors",
                    collapsed ? "h-5 w-5" : "h-4 w-4",
                    active ? "text-sidebar-primary" : "text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground"
                  )} />
                  {!collapsed && (
                    <div className="min-w-0">
                      <span className="text-sm font-medium leading-tight block">{item.label}</span>
                      <span className="text-[10px] text-sidebar-foreground/40 leading-tight block">
                        {item.description}
                      </span>
                    </div>
                  )}
                  {active && !collapsed && (
                    <Dot className="ml-auto h-6 w-6 text-sidebar-primary flex-shrink-0" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex items-center justify-center h-10 mx-3 mb-2 rounded-md text-sidebar-foreground/40 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground/70 transition-colors"
        >
          <ChevronLeft className={cn(
            "h-4 w-4 transition-transform duration-200",
            collapsed && "rotate-180"
          )} />
        </button>

        {/* Footer */}
        <div className={cn(
          "border-t border-sidebar-border py-3",
          collapsed ? "px-2 text-center" : "px-5"
        )}>
          {collapsed ? (
            <div className="flex justify-center">
              <div className="h-2 w-2 rounded-full bg-status-compliant" title="System Active" />
            </div>
          ) : (
            <>
              <div className="flex items-center gap-1.5 mb-1">
                <div className="h-1.5 w-1.5 rounded-full bg-status-compliant" />
                <p className="text-[10px] text-sidebar-foreground/50 font-medium uppercase tracking-[0.1em]">
                  System Active
                </p>
              </div>
              <p className="text-[10px] text-sidebar-foreground/30">
                Automated Monitoring v1.0
              </p>
            </>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:px-6 shadow-card">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary transition-colors lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Breadcrumb-style page title */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-foreground tracking-tight">
              {navItems.find(n => n.to === location.pathname)?.label ?? "Dashboard"}
            </span>
          </div>

          <div className="flex-1" />

          {/* Sync indicator */}
          <div className="flex items-center gap-2 rounded-md bg-secondary px-3 py-1.5">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-[11px] text-muted-foreground font-mono">
              Last sync: 10 Dec 2025, 14:30 IST
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
};
