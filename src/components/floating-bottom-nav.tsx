"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Home, User, NotebookPen, FolderKanban, Sparkles } from "lucide-react";

interface NavItem {
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  label: string;
}

const navItems: NavItem[] = [
  { icon: Home, href: "/?return=work", label: "Home" },
  { icon: User, href: "/about", label: "About" },
  { icon: NotebookPen, href: "/blog/posts", label: "Blog" },
  { icon: FolderKanban, href: "/projects", label: "Projects" },
  { icon: Sparkles, href: "/explore", label: "Explore" },
];

interface FloatingBottomNavProps {
  currentPath?: string;
  inline?: boolean;
}

export function FloatingBottomNav({
  currentPath = "/",
  inline = false,
}: FloatingBottomNavProps) {
  const reduced = useReducedMotion();
  const isActive = (href: string) => {
    if (href === "/?return=work") {
      return currentPath === "/";
    }
    return currentPath.startsWith(href);
  };

  return (
    <motion.nav
      initial={reduced || inline ? false : { y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        damping: 25,
        stiffness: 300,
        delay: 0.2,
      }}
      aria-label="Main"
      className={`flex justify-center md:hidden ${inline ? "relative z-10 pt-3" : "fixed bottom-4 inset-x-0 z-50"}`}
    >
      <div
        className={`flex items-center gap-1 rounded-full shadow-lg border border-white/20 ${inline ? "px-2 py-1" : "px-4 py-3"}`}
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)",
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <motion.a
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center p-2 rounded-full transition-colors"
              aria-current={active ? "page" : undefined}
              whileTap={reduced ? undefined : { scale: 0.9 }}
              style={{
                minWidth: "48px",
              }}
            >
              <div className="relative">
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    active
                      ? "text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                />
                {/* Active indicator dot */}
                {active && (
                  <motion.div
                    layoutId={reduced ? undefined : "activeIndicator"}
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
              </div>
              <span
                className={`text-[10px] mt-1 font-medium transition-colors ${
                  active ? "text-blue-600" : "text-gray-500"
                }`}
              >
                {item.label}
              </span>
            </motion.a>
          );
        })}
      </div>
    </motion.nav>
  );
}
