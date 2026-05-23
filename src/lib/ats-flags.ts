export function isDevBypassActive(): boolean {
  return (
    process.env.DEV_BYPASS_CREDITS === "true" &&
    process.env.NODE_ENV === "development"
  );
}
