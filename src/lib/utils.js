import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function isInstitutionalEmail(email = "") {
  const normalized = email.trim().toLowerCase();
  const parts = normalized.split("@");
  if (parts.length !== 2 || !parts[0]) return false;

  const domain = parts[1];
  return domain === "ac.bd" || domain.endsWith(".ac.bd");
}
