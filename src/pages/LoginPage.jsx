import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { validateEmail, validatePassword } from "../utils/validation";
import AuthLayout from "../components/AuthLayout";
import { Field, PasswordInput, Spinner } from "../components/UI";

const LoginPage = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "", rememberMe: false });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailValidation = validateEmail(form.email);
  const passwordValidation = validatePassword(form.password);
  const isValid = emailValidation.valid && passwordValidation.valid;

  const handleChange = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      await login({ email: form.email, password: form.password });
      showToast("Welcome back! You're logged in.", "success");
      navigate(from, { replace: true });
    } catch (err) {
      showToast(err.message || "Login failed. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue your journey" decorLabel="Secure Access">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field
          label="Email address"
          error={emailValidation.message}
          success={emailValidation.message}
          touched={touched.email}
        >
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email")(e.target.value)}
            onBlur={() => handleBlur("email")}
            placeholder="you@example.com"
            autoComplete="email"
            className={`input-field ${touched.email ? (emailValidation.valid ? "valid" : "error") : ""}`}
          />
        </Field>

        <Field
          label="Password"
          error={passwordValidation.message}
          success={passwordValidation.message}
          touched={touched.password}
        >
          <div onBlur={() => handleBlur("password")}>
            <PasswordInput
              id="password"
              value={form.password}
              onChange={handleChange("password")}
              placeholder="Your password"
              autoComplete="current-password"
              className={touched.password ? (passwordValidation.valid ? "valid" : "error") : ""}
            />
          </div>
        </Field>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div
              className={`w-4 h-4 rounded border-2 transition-all duration-200 flex items-center justify-center flex-shrink-0 ${
                form.rememberMe
                  ? "bg-ink-900 border-ink-900 dark:bg-cream dark:border-cream"
                  : "border-ink-300 dark:border-ink-600"
              }`}
              onClick={() => handleChange("rememberMe")(!form.rememberMe)}
            >
              {form.rememberMe && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="#faf8f4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <span className="text-xs text-ink-600 dark:text-ink-400 group-hover:text-ink-900 dark:group-hover:text-ink-200 transition-colors">
              Remember me
            </span>
          </label>
          <button
            type="button"
            className="text-xs text-ink-500 hover:text-ember transition-colors font-medium"
            onClick={() => showToast("Password reset link sent to your email!", "info")}
          >
            Forgot password?
          </button>
        </div>

        <button type="submit" disabled={isSubmitting} className="btn-primary flex items-center justify-center gap-2 mt-2">
          {isSubmitting ? <><Spinner size={16} /> Signing in...</> : "Sign In"}
        </button>

        <div className="auth-divider">
          <span className="text-xs text-ink-400 font-body">Don't have an account?</span>
        </div>

        <Link to="/register" className="btn-secondary flex items-center justify-center gap-2">
          Create account
        </Link>
      </form>

      
    </AuthLayout>
  );
};

export default LoginPage;
