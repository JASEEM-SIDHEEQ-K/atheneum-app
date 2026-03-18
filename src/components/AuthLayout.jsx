import React from "react";
import { DarkModeToggle } from "./UI";

const AuthLayout = ({ children, title, subtitle, decorLabel }) => {
  return (
    <div className="min-h-screen auth-bg-pattern flex flex-col">
      <div className="grain" />

      <header className="relative z-10 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-ink-900 dark:bg-cream flex items-center justify-center">
            <span className="text-cream dark:text-ink-900 text-xs font-bold font-mono">A</span>
          </div>
          <span className="font-display text-sm font-semibold text-ink-800 dark:text-ink-200 tracking-wide">
            Atheneum
          </span>
        </div>
        <DarkModeToggle />
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {decorLabel && (
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-ink-200 dark:bg-ink-800" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-ink-400 font-mono">
                {decorLabel}
              </span>
              <div className="h-px flex-1 bg-ink-200 dark:bg-ink-800" />
            </div>
          )}

          <div className="text-center mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-950 dark:text-ink-50 leading-tight">
              {title}
            </h1>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-400 font-body">{subtitle}</p>
          </div>

          <div className="auth-card p-6 md:p-8">
            {children}
          </div>
        </div>
      </main>

      <footer className="relative z-10 text-center py-4 text-xs text-ink-400 font-body">
        © 2026 Atheneum — All rights reserved
      </footer>
    </div>
  );
};

export default AuthLayout;
