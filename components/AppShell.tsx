import Link from "next/link";
import {
  ArrowLeft,
  ImageIcon,
  LayoutDashboard,
  Link2,
  ListChecks,
  Play,
  UserPlus,
  Users
} from "lucide-react";
import { BrandMark } from "./BrandMark";

const navItems = [
  { href: "/admin", label: "관리자", icon: LayoutDashboard },
  { href: "/invite", label: "초대", icon: Link2 },
  { href: "/join", label: "등록", icon: UserPlus },
  { href: "/matching", label: "매칭", icon: Play },
  { href: "/results", label: "결과", icon: ListChecks }
];

interface AppShellProps {
  children: React.ReactNode;
  backHref?: string;
  showNav?: boolean;
  rightSlot?: React.ReactNode;
}

export function AppShell({ children, backHref, showNav = true, rightSlot }: AppShellProps) {
  return (
    <div className="min-h-screen pb-24">
      <header className="fixed left-0 top-0 z-50 h-16 w-full border-b border-slate-200 bg-white/86 shadow-sm backdrop-blur-md">
        <div className="page-shell flex h-full items-center justify-between">
          <div className="flex items-center gap-3">
            {backHref ? (
              <Link
                href={backHref}
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100"
                aria-label="뒤로가기"
              >
                <ArrowLeft size={21} />
              </Link>
            ) : null}
            <BrandMark />
          </div>
          {showNav ? (
            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="focus-ring inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-bold text-slate-600 transition hover:bg-surface-low hover:text-brand-indigo"
                  >
                    <Icon size={17} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          ) : null}
          <div className="flex items-center gap-2">
            {rightSlot}
            <div className="hidden h-9 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-500 sm:flex">
              <Users size={15} />
              Live Demo
            </div>
          </div>
        </div>
      </header>
      <main className="pt-24">{children}</main>
      {showNav ? (
        <nav className="fixed bottom-0 left-0 z-50 flex w-full justify-around border-t border-slate-200 bg-white px-2 py-3 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring flex min-w-14 flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-[11px] font-black text-slate-500 transition hover:bg-surface-low hover:text-brand-indigo"
              >
                <Icon size={20} />
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/results#assets"
            className="focus-ring flex min-w-14 flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-[11px] font-black text-slate-500 transition hover:bg-surface-low hover:text-brand-indigo"
          >
            <ImageIcon size={20} />
            이미지
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
