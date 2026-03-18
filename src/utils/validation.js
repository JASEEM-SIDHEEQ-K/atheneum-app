export const validateEmail = (email) => {
  if (!email.trim()) return { valid: false, message: "Email is required" };
  const regex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
  if (!regex.test(email)) return { valid: false, message: "Enter a valid email address" };
  return { valid: true, message: "Looks good!" };
};

export const validatePassword = (password) => {
  if (!password) return { valid: false, message: "Password is required" };
  if (password.length < 6) return { valid: false, message: "Password must be at least 6 characters" };
  return { valid: true, message: "Strong enough!" };
};

export const validateUsername = (username) => {
  if (!username.trim()) return { valid: false, message: "Username is required" };
  if (username.length < 3) return { valid: false, message: "Username must be at least 3 characters" };
  if (username.length > 20) return { valid: false, message: "Username must be 20 characters or less" };
  const regex = /^[a-zA-Z0-9_]+$/;
  if (!regex.test(username)) return { valid: false, message: "Only letters, numbers, and underscores" };
  return { valid: true, message: "Username looks great!" };
};

export const validateFullName = (fullName) => {
  if (!fullName.trim()) return { valid: false, message: "Full name is required" };
  if (fullName.trim().length < 2) return { valid: false, message: "Name must be at least 2 characters" };
  return { valid: true, message: "Perfect!" };
};

export const getPasswordStrength = (password) => {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "Weak", color: "#c9430a" };
  if (score <= 2) return { score, label: "Fair", color: "#e07b39" };
  if (score <= 3) return { score, label: "Good", color: "#9a7d5e" };
  if (score <= 4) return { score, label: "Strong", color: "#4a7c59" };
  return { score, label: "Very Strong", color: "#2d5e3e" };
};
