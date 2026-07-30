import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Palette, CreditCard, ExternalLink, LogOut, Menu, X } from 'lucide-react';
import { COLLECTIONS, ADMIN_ORDER } from '@/lib/collections';
import { useAuth } from '@/lib/AuthContext';

const linkBase =
  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors';

function NavItem({ to, end, icon: Icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `${linkBase} ${isActive ? 'bg-aqua/15 text-aqua' : 'text-ink-muted hover:bg-surface hover:text-ink-text'}`
      }
    >
      <Icon size={16} />
      {label}
    </NavLink>
  );
}

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const nav = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <div className="mb-4 px-1">
        <p className="font-heading text-sm font-bold text-ink-text">Admin</p>
        {user?.email && <p className="truncate font-mono text-[11px] text-ink-muted/70">{user.email}</p>}
      </div>

      <NavItem to="/admin" end icon={LayoutDashboard} label="Dashboard" onClick={close} />
      <NavItem to="/admin/appearance" icon={Palette} label="Appearance" onClick={close} />
      <NavItem to="/admin/billing" icon={CreditCard} label="Billing" onClick={close} />

      <p className="mt-4 mb-1 px-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted/60">
        Content
      </p>
      {ADMIN_ORDER.map((name) => {
        const cfg = COLLECTIONS[name];
        return (
          <NavItem key={name} to={`/admin/${name}`} icon={cfg.icon} label={cfg.label} onClick={close} />
        );
      })}

      <div className="mt-auto space-y-1 border-t border-hairline pt-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkBase} text-ink-muted hover:bg-surface hover:text-ink-text`}
        >
          <ExternalLink size={16} />
          View site
        </a>
        <button
          onClick={() => logout(true)}
          className={`${linkBase} w-full text-ink-muted hover:bg-surface hover:text-red-400`}
        >
          <LogOut size={16} />
          Log out
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-ink text-ink-text" dir="ltr">
      {/* mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-hairline bg-ink/90 px-4 py-3 backdrop-blur lg:hidden">
        <span className="font-heading text-sm font-bold">Admin</span>
        <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="rounded-md border border-hairline p-1.5">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div className="mx-auto flex max-w-7xl">
        {/* desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-hairline bg-surface/30 lg:block">
          {nav}
        </aside>

        {/* mobile drawer */}
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={close} />
            <aside className="absolute inset-y-0 left-0 w-64 border-r border-hairline bg-ink">
              {nav}
            </aside>
          </div>
        )}

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
