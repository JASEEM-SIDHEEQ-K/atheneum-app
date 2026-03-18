import React, { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";

// Dark Mode Toggle
export const DarkModeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-ink-500 focus:ring-offset-2"
      style={{ backgroundColor: isDark ? "#9a7d5e" : "#c8b99e" }}
      aria-label="Toggle dark mode"
    >
      <span
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full transition-transform duration-300 flex items-center justify-center text-xs"
        style={{
          backgroundColor: isDark ? "#0f0d0a" : "#faf8f4",
          transform: isDark ? "translateX(24px)" : "translateX(0)",
        }}
      >
        {isDark ? "🌙" : "☀️"}
      </span>
    </button>
  );
};

// Password Input with show/hide
export const PasswordInput = ({ value, onChange, placeholder = "Password", className = "", id, autoComplete }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`input-field pr-12 ${className}`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="pw-toggle"
        tabIndex={-1}
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? (
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        ) : (
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
};

// Field wrapper with validation feedback
export const Field = ({ label, error, success, touched, children, hint }) => {
  return (
    <div className="space-y-1.5">
      <label className="field-label">{label}</label>
      {children}
      {touched && error && (
        <p className="text-xs text-ember flex items-center gap-1.5 animate-fade-up">
          <span className="w-3 h-3 rounded-full bg-ember text-white flex items-center justify-center text-[8px] font-bold flex-shrink-0">!</span>
          {error}
        </p>
      )}
      {touched && !error && success && (
        <p className="text-xs text-sage flex items-center gap-1.5 animate-fade-up">
          <span className="w-3 h-3 rounded-full bg-sage text-white flex items-center justify-center text-[8px] font-bold flex-shrink-0">✓</span>
          {success}
        </p>
      )}
      {hint && !touched && (
        <p className="text-xs text-ink-400">{hint}</p>
      )}
    </div>
  );
};

// Password strength indicator
export const PasswordStrength = ({ password }) => {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  const labels = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"];
  const colors = ["", "#c9430a", "#e07b39", "#9a7d5e", "#4a7c59", "#2d5e3e"];

  if (!password) return null;

  return (
    <div className="space-y-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex-1 h-1 rounded-full overflow-hidden bg-ink-100 dark:bg-ink-800">
            <div
              className="strength-bar h-full rounded-full"
              style={{
                width: i <= score ? "100%" : "0%",
                backgroundColor: colors[score] || "transparent",
              }}
            />
          </div>
        ))}
      </div>
      <p className="text-xs font-medium" style={{ color: colors[score] }}>
        {labels[score]}
      </p>
    </div>
  );
};

// Loading Spinner
export const Spinner = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="animate-spin"
  >
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
  </svg>
);

// Skeleton loaders
export const ProfileSkeleton = () => (
  <div className="space-y-6 animate-pulse-slow">
    <div className="flex flex-col items-center gap-4">
      <div className="skeleton w-24 h-24 rounded-full" />
      <div className="space-y-2 text-center">
        <div className="skeleton h-6 w-40 mx-auto" />
        <div className="skeleton h-4 w-28 mx-auto" />
      </div>
    </div>
    <div className="space-y-3">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-ink-50 dark:bg-ink-900">
          <div className="skeleton w-8 h-8 rounded-lg flex-shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="skeleton h-3 w-16" />
            <div className="skeleton h-4 w-32" />
          </div>
        </div>
      ))}
    </div>
  </div>
);
