// Test-mode switch for server-only shortcuts (on-screen OTPs, simulated
// payments, the dev session secret). These keep the app runnable with zero
// setup locally, but in production they would let anyone sign in as any
// number or unlock premium for free. They are therefore disabled in
// production unless ALLOW_TEST_MODE=true is set on purpose (e.g. a private
// staging deploy).
export function testModeAllowed(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.ALLOW_TEST_MODE === "true";
}
