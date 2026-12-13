import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ChevronRight, ExternalLink, FilePenLine, FileText, FolderGit2, LayoutDashboard, LogOut, Menu, Moon, PanelLeftClose, PanelLeftOpen, Sun, X } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import { getAdminTheme, saveAdminTheme, type AdminTheme } from "../lib/admin-theme";
import { AdminAuthProvider, useRequireAuth } from "./useRequireAuth";

const navItems = [
  { label: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Blogs", path: "/admin/blogs", icon: FileText },
  { label: "Projects", path: "/admin/projects", icon: FolderGit2 },
  { label: "Site content", path: "/admin/content", icon: FilePenLine },
];
const pageNames: Record<string, string> = { "/admin/dashboard": "Overview", "/admin/blogs": "Blogs", "/admin/blogs/blog-editor": "Blog editor", "/admin/projects": "Projects", "/admin/projects/project-editor": "Project editor", "/admin/content": "Site content" };

export default function AdminLayout() {
  const checkingAuth = useRequireAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobileNav, setIsMobileNav] = useState(() => window.matchMedia("(max-width: 900px)").matches);
  const [email, setEmail] = useState("Administrator");
  const [theme, setTheme] = useState<AdminTheme>(getAdminTheme);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const wasMobileOpen = useRef(false);
  const title = pageNames[location.pathname] || "Admin";

  useEffect(() => { supabase.auth.getUser().then(({ data }) => { if (data.user?.email) setEmail(data.user.email); }); }, []);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const update = (event: MediaQueryListEvent) => {
      setIsMobileNav(event.matches);
      if (!event.matches) setMobileOpen(false);
    };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      if (wasMobileOpen.current && isMobileNav) menuTriggerRef.current?.focus();
      wasMobileOpen.current = false;
      return;
    }

    wasMobileOpen.current = true;
    const drawer = drawerRef.current;
    const focusable = () => drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) ?? [];
    const first = focusable()[0];
    (first ?? drawer)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) {
        event.preventDefault();
        drawer?.focus();
        return;
      }
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileNav, mobileOpen]);

  const goTo = (path: string) => { navigate(path); setMobileOpen(false); };
  const showLogoutError = () => {
    setLogoutError("Unable to sign out. Please try again.");
    if (isMobileNav) setMobileOpen(true);
  };
  const handleLogout = async () => {
    setLogoutError(null);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        showLogoutError();
        return;
      }
      navigate("/login", { replace: true });
    } catch {
      showLogoutError();
    }
  };
  useLayoutEffect(() => { mainRef.current?.scrollTo({ top: 0, left: 0, behavior: "auto" }); }, [location.key, location.pathname, location.search]);
  useLayoutEffect(() => {
    document.documentElement.dataset.adminTheme = theme;
    saveAdminTheme(theme);
    return () => { delete document.documentElement.dataset.adminTheme; };
  }, [theme]);

  if (checkingAuth) return <AdminAuthProvider checking><div className="admin-login dashboard-shell"><div className="admin-loading-card" role="status" aria-live="polite"><span className="admin-spinner" aria-hidden="true" />Checking session</div></div></AdminAuthProvider>;

  return (
    <AdminAuthProvider checking={false}>
    <div className={`dashboard-shell ${collapsed ? "is-collapsed" : ""}`} data-admin-theme={theme}>
      {mobileOpen && <button className="admin-backdrop" type="button" aria-hidden="true" tabIndex={-1} onClick={() => setMobileOpen(false)} />}
      <aside
        id="admin-mobile-drawer"
        ref={drawerRef}
        tabIndex={mobileOpen ? -1 : undefined}
        className={`admin-sidebar ${mobileOpen ? "is-open" : ""}`}
        role={mobileOpen && isMobileNav ? "dialog" : undefined}
        aria-label={mobileOpen && isMobileNav ? "Admin navigation" : undefined}
        aria-modal={mobileOpen && isMobileNav ? true : undefined}
        aria-hidden={isMobileNav && !mobileOpen ? true : undefined}
        inert={isMobileNav && !mobileOpen}
      >
        <div className="admin-brand">
          <div className="admin-brand-mark" aria-hidden="true">DS</div>
          {!collapsed && <div className="admin-brand-copy"><strong>Deepak Sharma</strong><span>Portfolio Admin</span></div>}
          <button className="admin-icon-button admin-mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X aria-hidden="true" /></button>
        </div>
        <nav className="admin-nav" aria-label="Admin navigation links">
          {!collapsed && <p className="admin-nav-label">Workspace</p>}
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path || (item.path !== "/admin/dashboard" && location.pathname.startsWith(item.path + "/"));
            return <button key={item.path} onClick={() => goTo(item.path)} className={`admin-nav-item ${active ? "is-active" : ""}`} title={collapsed ? item.label : undefined} aria-label={item.label} aria-current={active ? "page" : undefined}><Icon aria-hidden="true" />{!collapsed && <span>{item.label}</span>}</button>;
          })}
        </nav>
        <div className="admin-sidebar-footer">
          <a href="/" className="admin-nav-item" title={collapsed ? "View live site" : undefined} aria-label="View live site"><ExternalLink aria-hidden="true" />{!collapsed && <span>View live site</span>}</a>
          <button onClick={handleLogout} className="admin-nav-item admin-logout" title={collapsed ? "Sign out" : undefined} aria-label="Sign out"><LogOut aria-hidden="true" />{!collapsed && <span>Sign out</span>}</button>
          {logoutError && <p className="px-3 py-2 text-xs text-red-300" role="alert">{logoutError}</p>}
          {!collapsed && <div className="admin-profile"><div className="admin-avatar">{email.slice(0, 1).toUpperCase()}</div><div><strong>{email.split("@")[0]}</strong><span>{email}</span></div></div>}
        </div>
      </aside>
      <section className="admin-workspace" inert={isMobileNav && mobileOpen}>
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              ref={menuTriggerRef}
              id="admin-mobile-menu-trigger"
              className="admin-icon-button admin-mobile-menu"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              aria-controls="admin-mobile-drawer"
            ><Menu /></button>
            <button className="admin-icon-button admin-collapse" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} aria-controls="admin-mobile-drawer">{collapsed ? <PanelLeftOpen aria-hidden="true" /> : <PanelLeftClose aria-hidden="true" />}</button>
            <div><div className="admin-breadcrumb"><span>Admin</span><ChevronRight /><span>{title}</span></div><h1>{title}</h1></div>
          </div>
          <div className="admin-top-actions">
            <div className="admin-theme-switcher" role="group" aria-label="Dashboard theme">
              <button type="button" onClick={() => setTheme("light")} aria-label="Light mode" aria-pressed={theme === "light"} className="admin-theme-option"><Sun aria-hidden="true" /><span>Light</span></button>
              <button type="button" onClick={() => setTheme("dark")} aria-label="Dark mode" aria-pressed={theme === "dark"} className="admin-theme-option"><Moon aria-hidden="true" /><span>Dark</span></button>
            </div>
            <div className="admin-top-profile"><div className="admin-avatar">{email.slice(0, 1).toUpperCase()}</div><div><strong>{email.split("@")[0]}</strong><span>Administrator</span></div></div>
          </div>
        </header>
        <main id="admin-scroll" ref={mainRef} className="admin-main"><div className="admin-content"><Outlet /></div></main>
      </section>
    </div>
    </AdminAuthProvider>
  );
}
