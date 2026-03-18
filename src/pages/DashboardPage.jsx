import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { authApi } from "../services/authApi";
import { ProfileSkeleton, DarkModeToggle, Spinner } from "../components/UI";

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 p-4 rounded-xl bg-ink-50 dark:bg-ink-900/60 border border-ink-100/50 dark:border-ink-800/50 group hover:border-ink-300 dark:hover:border-ink-600 transition-all duration-200">
    <div className="w-9 h-9 rounded-lg bg-white dark:bg-ink-800 border border-ink-100 dark:border-ink-700 flex items-center justify-center flex-shrink-0 text-ink-500 dark:text-ink-400 group-hover:text-ink-700 dark:group-hover:text-ink-300 transition-colors">
      {icon}
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[10px] uppercase tracking-widest font-semibold text-ink-400 dark:text-ink-500 font-mono mb-0.5">{label}</p>
      <p className="text-sm font-medium text-ink-800 dark:text-ink-200 truncate">{value}</p>
    </div>
  </div>
);

const DashboardPage = () => {
  const { user, logout, fetchCurrentUser, isLoading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const fileInputRef = useRef(null);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      logout();
      showToast("You've been signed out. See you soon!", "info");
      navigate("/login", { replace: true });
    }, 600);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    setIsUploadingAvatar(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        await authApi.updateUser(user.id, { avatar: reader.result });
        await fetchCurrentUser();
        showToast("Profile picture updated!", "success");
      } catch {
        showToast("Failed to update avatar.", "error");
      } finally {
        setIsUploadingAvatar(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="min-h-screen auth-bg-pattern">
      <div className="grain" />

      <header className="relative z-10 border-b border-ink-100 dark:border-ink-900 bg-white/50 dark:bg-ink-950/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-ink-900 dark:bg-cream flex items-center justify-center">
              <span className="text-cream dark:text-ink-900 text-xs font-bold font-mono">A</span>
            </div>
            <span className="font-display text-sm font-semibold text-ink-800 dark:text-ink-200 tracking-wide">Atheneum</span>
          </div>
          <div className="flex items-center gap-4">
            <DarkModeToggle />
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center gap-2 text-xs font-semibold text-ink-600 dark:text-ink-400 hover:text-ember dark:hover:text-ember transition-colors px-3 py-1.5 rounded-lg hover:bg-ink-50 dark:hover:bg-ink-900"
            >
              {isLoggingOut ? <Spinner size={14} /> : (
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
                </svg>
              )}
              <span className="hidden sm:inline">{isLoggingOut ? "Signing out..." : "Sign Out"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-4 py-8 md:py-12">
        {isLoading && !user ? (
          <div className="max-w-md mx-auto"><ProfileSkeleton /></div>
        ) : user ? (
          <div className="animate-fade-up">
            <div className="mb-8 text-center">
              <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-ink-400 font-mono mb-2">Member Profile</p>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-950 dark:text-ink-50">
                Welcome back, <span className="italic">{user.fullName.split(" ")[0]}</span>
              </h1>
            </div>

            <div className="grid md:grid-cols-5 gap-6">
              {/* Avatar card */}
              <div className="md:col-span-2">
                <div className="auth-card p-6 flex flex-col items-center gap-4 text-center">
                  <div className="relative group">
                    <div className="avatar-ring">
                      <div className="bg-white dark:bg-ink-950 rounded-full p-0.5">
                        {isUploadingAvatar ? (
                          <div className="w-24 h-24 rounded-full bg-ink-100 dark:bg-ink-800 flex items-center justify-center">
                            <Spinner size={24} />
                          </div>
                        ) : (
                          <img
                            src={user.avatar}
                            alt={user.fullName}
                            className="w-24 h-24 rounded-full object-cover"
                            onError={(e) => {
                              e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.fullName)}&backgroundColor=9a7d5e`;
                            }}
                          />
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 rounded-full bg-ink-900/0 hover:bg-ink-900/40 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100"
                    >
                      <span className="text-white text-xs font-semibold">Change</span>
                    </button>
                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-ink-950 dark:text-ink-50">{user.fullName}</h2>
                    <p className="text-sm text-ink-500 dark:text-ink-400 font-mono mt-0.5">@{user.username}</p>
                  </div>

                  <div className="px-3 py-1 rounded-full bg-sage/10 border border-sage/30 text-sage text-xs font-semibold">
                    ✓ Verified Member
                  </div>

                  <div className="w-full pt-4 border-t border-ink-100 dark:border-ink-800">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center">
                        <p className="text-lg font-bold font-display text-ink-900 dark:text-ink-100">#{user.id}</p>
                        <p className="text-[10px] text-ink-400 uppercase tracking-widest font-mono">Member ID</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold font-display text-ink-900 dark:text-ink-100">
                          {Math.floor((Date.now() - new Date(user.createdAt).getTime()) / 86400000)}d
                        </p>
                        <p className="text-[10px] text-ink-400 uppercase tracking-widest font-mono">Member</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="btn-secondary flex items-center justify-center gap-2 text-ember border-ember/30 hover:bg-ember/5 w-full text-sm py-2"
                  >
                    {isLoggingOut ? <Spinner size={14} /> : null}
                    {isLoggingOut ? "Signing out..." : "Sign Out"}
                  </button>
                </div>
              </div>

              {/* Profile details */}
              <div className="md:col-span-3 space-y-4">
                <div className="auth-card p-6">
                  <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-ink-100 mb-4">Account Details</h3>
                  <div className="space-y-3">
                    <InfoRow icon={<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" /></svg>} label="Full Name" value={user.fullName} />
                    <InfoRow icon={<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></svg>} label="Username" value={`@${user.username}`} />
                    <InfoRow icon={<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>} label="Email" value={user.email} />
                    <InfoRow icon={<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>} label="Member Since" value={formatDate(user.createdAt)} />
                  </div>
                </div>

                <div className="auth-card p-6">
                  <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-ink-100 mb-1">Email Verification</h3>
                  <p className="text-xs text-ink-500 dark:text-ink-400 mb-4">Your account security status</p>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-sage/5 border border-sage/20">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-sage/20 flex items-center justify-center text-sage">
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink-800 dark:text-ink-200">Email verified</p>
                        <p className="text-xs text-ink-500">{user.email}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-sage px-2 py-0.5 bg-sage/10 rounded-full">Active</span>
                  </div>
                </div>

                <div className="auth-card p-6">
                  <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-ink-100 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Change Password", icon: "🔑", action: () => showToast("Password change email sent!", "info") },
                      { label: "Upload Photo", icon: "📷", action: () => fileInputRef.current?.click() },
                      { label: "Privacy Settings", icon: "🔒", action: () => showToast("Privacy settings coming soon!", "info") },
                      { label: "Export Data", icon: "📦", action: () => showToast("Your data export is being prepared.", "success") },
                    ].map((action) => (
                      <button
                        key={action.label}
                        onClick={action.action}
                        className="flex items-center gap-3 p-3 rounded-xl bg-ink-50 dark:bg-ink-900/60 border border-ink-100/50 dark:border-ink-800/50 hover:border-ink-300 dark:hover:border-ink-600 transition-all duration-200 text-left group"
                      >
                        <span className="text-lg">{action.icon}</span>
                        <span className="text-xs font-medium text-ink-700 dark:text-ink-300 group-hover:text-ink-900 dark:group-hover:text-ink-100 transition-colors">{action.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
};

export default DashboardPage;
