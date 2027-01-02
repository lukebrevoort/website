"use client";

import React from "react";
import { ModernSidebar } from "./modern-sidebar";
import { FloatingBottomNav } from "./floating-bottom-nav";

interface ModernAppSidebarProps {
  currentPath?: string;
  children?: React.ReactNode;
  backgroundGradient?: string;
  inlineMobileNav?: boolean;
}

const getDefaultBackground = (path?: string) => {
  switch (path) {
    case "/about":
      return "bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100 dark:from-purple-900 dark:via-pink-900 dark:to-rose-900";
    case "/models":
      return "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 dark:from-green-900 dark:via-emerald-900 dark:to-teal-900";
    case "/documentation":
      return "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-100 dark:from-orange-900 dark:via-amber-900 dark:to-yellow-900";
    case "/blog/posts":
      return "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-100 dark:from-violet-900 dark:via-purple-900 dark:to-fuchsia-900";
    default:
      return "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-blue-900 dark:to-indigo-900";
  }
};

export function ModernAppSidebar({
  currentPath,
  children,
  backgroundGradient,
  inlineMobileNav = false,
}: ModernAppSidebarProps) {
  const bgClass = backgroundGradient || getDefaultBackground(currentPath);

  return (
    <div className="flex min-h-screen">
      <div className="hidden shrink-0 md:block">
        <ModernSidebar currentPath={currentPath} />
      </div>
      <div className={`min-w-0 flex-1 md:overflow-hidden ${inlineMobileNav ? "" : "pb-24 md:pb-0"} ${bgClass}`}>
        {inlineMobileNav && <div className="bg-[#ede9df] md:hidden"><FloatingBottomNav currentPath={currentPath} inline /></div>}
        {children}
      </div>
      {!inlineMobileNav && <FloatingBottomNav currentPath={currentPath} />}
    </div>
  );
}
