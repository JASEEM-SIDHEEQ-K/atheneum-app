import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { validateEmail, validatePassword, validateUsername, validateFullName } from "../utils/validation";
import AuthLayout from "../components/AuthLayout";
import { Field, PasswordInput, PasswordStrength, Spinner } from "../components/UI";
import { authApi } from "../services/authApi";

const RegisterPage = () => {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ fullName: "", username: "", email: "", password: "" });
  const [touched, setTouched] = useState({ fullName: false, username: false, email: false, password: false });
  const [usernameStatus, setUsernameStatus] = useState("idle"); // idle | checking | taken | available
  const [emailStatus, setEmailStatus] = useState("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const usernameTimerRef = useRef(null);
  const emailTimerRef = useRef(null);

  const fullNameValidation = validateFullName(form.fullName);
  const usernameValidation = validateUsername(form.username);
  const emailValidation = validateEmail(form.email);
  const passwordValidation = validatePassword(form.password);

  const handleChange = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    if (field === "username" && validateUsername(value).valid) {
      setUsernameStatus("checking");
      if (usernameTimerRef.current) clearTimeout(usernameTimerRef.current);
      usernameTimerRef.current = setTimeout(async () => {
        const exists = await authApi.checkUsernameExists(value);
        setUsernameStatus(exists ? "taken" : "available");
      }, 600);
    }

    if (field === "email" && validateEmail(value).valid) {
      setEmailStatus("checking");
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
      emailTimerRef.current = setTimeout(async () => {
        const exists = await authApi.checkEmailExists(value);
        setEmailStatus(exists ? "taken" : "available");
      }, 600);
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const getUsernameFieldStatus = () => {
    if (!touched.username) return { error: undefined, success: undefined };
    if (!usernameValidation.valid) return { error: usernameValidation.message, success: undefined };
    if (usernameStatus === "checking") return { error: undefined, success: undefined };
    if (usernameStatus === "taken") return { error: "This username is already taken", success: undefined };
    if (usernameStatus === "available") return { error: undefined, success: "Username is available!" };
    return { error: undefined, success: usernameValidation.message };
  };

  const getEmailFieldStatus = () => {
    if (!touched.email) return { error: undefined, success: undefined };
    if (!emailValidation.valid) return { error: emailValidation.message, success: undefined };
    if (emailStatus === "checking") return { error: undefined, success: undefined };
    if (emailStatus === "taken") return { error: "An account with this email already exists", success: undefined };
    if (emailStatus === "available") return { error: undefined, success: "Email is available!" };
    return { error: undefined, success: emailValidation.message };
  };

  const isFormValid =
    fullNameValidation.valid &&
    usernameValidation.valid &&
    usernameStatus !== "taken" &&
    emailValidation.valid &&
    emailStatus !== "taken" &&
    passwordValidation.valid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ fullName: true, username: true, email: true, password: true });
    if (!isFormValid) {
      showToast("Please fix all errors before submitting.", "error");
      return;
    }
    setIsSubmitting(true);
    try {
      await register({ ...form });
      showToast("Account created! Welcome aboard 🎉", "success");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      showToast(err.message || "Registration failed.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const usernameStatus_ = getUsernameFieldStatus();
  const emailStatus_ = getEmailFieldStatus();

  return (
    <AuthLayout title="Create account" subtitle="Join thousands of users today" decorLabel="Registration">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field label="Full Name" error={fullNameValidation.message} success={fullNameValidation.message} touched={touched.fullName}>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => handleChange("fullName")(e.target.value)}
            onBlur={() => handleBlur("fullName")}
            placeholder="Enter full name"
            autoComplete="name"
            className={`input-field ${touched.fullName ? (fullNameValidation.valid ? "valid" : "error") : ""}`}
          />
        </Field>

        <Field
          label="Username"
          error={usernameStatus_.error}
          success={usernameStatus_.success}
          touched={touched.username}
          hint="3–20 characters, letters/numbers/underscores only"
        >
          <div className="relative">
            <input
              type="text"
              value={form.username}
              onChange={(e) => handleChange("username")(e.target.value)}
              onBlur={() => handleBlur("username")}
              placeholder="Enter user name"
              autoComplete="username"
              className={`input-field ${touched.username ? (usernameStatus_.error ? "error" : usernameStatus_.success ? "valid" : "") : ""}`}
            />
            {usernameStatus === "checking" && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2"><Spinner size={14} /></div>
            )}
          </div>
        </Field>

        <Field
          label="Email address"
          error={emailStatus_.error}
          success={emailStatus_.success}
          touched={touched.email}
        >
          <div className="relative">
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email")(e.target.value)}
              onBlur={() => handleBlur("email")}
              placeholder="you@example.com"
              autoComplete="email"
              className={`input-field ${touched.email ? (emailStatus_.error ? "error" : emailStatus_.success ? "valid" : "") : ""}`}
            />
            {emailStatus === "checking" && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2"><Spinner size={14} /></div>
            )}
          </div>
        </Field>

        <Field label="Password" error={passwordValidation.message} success={passwordValidation.message} touched={touched.password}>
          <div onBlur={() => handleBlur("password")}>
            <PasswordInput
              value={form.password}
              onChange={handleChange("password")}
              placeholder="Choose a strong password"
              autoComplete="new-password"
              className={touched.password ? (passwordValidation.valid ? "valid" : "error") : ""}
            />
          </div>
          {form.password && (
            <div className="mt-2">
              <PasswordStrength password={form.password} />
            </div>
          )}
        </Field>

        <button type="submit" disabled={isSubmitting} className="btn-primary flex items-center justify-center gap-2 mt-2">
          {isSubmitting ? <><Spinner size={16} /> Creating account...</> : "Create Account"}
        </button>

        <div className="auth-divider">
          <span className="text-xs text-ink-400 font-body">Already have an account?</span>
        </div>

        <Link to="/login" className="btn-secondary flex items-center justify-center gap-2">
          Sign in instead
        </Link>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
