export type Choice = "yes" | "no" | null;
export const key = "mnsa_click_v1";
export function readChoice(): Choice {
  try {
    const value = document.cookie.split("; ").find(item=>item.startsWith(key+"="))?.split("=")[1];
    if (value === "yes" || value === "no") return value;
  } catch { /* Contact remains available with cookies disabled. */ }
  return null;
}
