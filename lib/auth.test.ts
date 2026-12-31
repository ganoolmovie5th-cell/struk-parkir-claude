import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const jar = new Map<string, { value: string; options: Record<string, unknown> }>();
const hdrs = new Map<string, string>();
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (n: string) => (jar.has(n) ? { name: n, value: jar.get(n)!.value } : undefined),
    set: (n: string, value: string, options: Record<string, unknown>) => void jar.set(n, { value, options }),
    delete: (n: string) => void jar.delete(n),
  }),
  headers: async () => ({ get: (n: string) => hdrs.get(n.toLowerCase()) ?? null }),
}));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
vi.mock("./i18n", () => ({
  getDict: async () => ({ login: { notConfigured: "NC", wrong: (n: number) => `wrong:${n}`, locked: (m: number) => `locked:${m}` } }),
}));

const form = (u: string, p: string) => { const f = new FormData(); f.set("username", u); f.set("password", p); return f; };
let n = 0;
const attempt = async (u: string, p: string) => {
  const pr = login(null, form(u, p));
  await vi.advanceTimersByTimeAsync(600);
  return pr;
};
let login: typeof import("./actions").login;
let isLoggedIn: typeof import("./session").isLoggedIn;
let safeEq: typeof import("./session").safeEq;

beforeEach(async () => {
  vi.useFakeTimers();
  jar.clear(); hdrs.clear();
  hdrs.set("x-forwarded-for", `10.0.0.${++n}, 1.1.1.1`); // unique client per test (rate limiter is module state)
  vi.stubEnv("ADMIN_USER", "admin");
  vi.stubEnv("ADMIN_PASSWORD", "s3cret");
  vi.stubEnv("SESSION_SECRET", "test-secret");
  ({ login } = await import("./actions"));
  ({ isLoggedIn, safeEq } = await import("./session"));
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs(); });

describe("safeEq", () => {
  it("compares equal and different strings, even of different length", () => {
    expect(safeEq("abc", "abc")).toBe(true);
    expect(safeEq("abc", "abd")).toBe(false);
    expect(safeEq("abc", "abcd")).toBe(false);
    expect(safeEq("", "")).toBe(true);
  });
});

describe("login", () => {
  it("refuses when the server is not configured", async () => {
    vi.stubEnv("SESSION_SECRET", "");
    expect(await login(null, form("admin", "s3cret"))).toBe("NC");
    vi.stubEnv("SESSION_SECRET", "x"); vi.stubEnv("ADMIN_PASSWORD", "");
    expect(await login(null, form("admin", "s3cret"))).toBe("NC");
  });
  it("logs in with correct credentials and sets a secure session cookie", async () => {
    expect(await attempt("admin", "s3cret")).toBe("OK");
    const c = jar.get("sp_session")!;
    expect(c.options).toMatchObject({ httpOnly: true, sameSite: "lax", path: "/" });
    expect(Number(c.options.maxAge)).toBe(43200);
    expect(await isLoggedIn()).toBe(true);
  });
  it("rejects a wrong password and a wrong username without a session", async () => {
    expect(await attempt("admin", "nope")).toBe("wrong:2");
    expect(await attempt("root", "s3cret")).toBe("wrong:1");
    expect(jar.has("sp_session")).toBe(false);
  });
  it("locks the client for 15 minutes after 3 failures, even for the right password", async () => {
    await attempt("admin", "x"); await attempt("admin", "x");
    expect(await attempt("admin", "x")).toBe("locked:15");
    expect(await login(null, form("admin", "s3cret"))).toMatch(/^locked:\d+$/);
    expect(jar.has("sp_session")).toBe(false);
  });
  it("lock expires after 15 minutes and the counter restarts", async () => {
    await attempt("admin", "x"); await attempt("admin", "x"); await attempt("admin", "x");
    await vi.advanceTimersByTimeAsync(15 * 60 * 1000 + 1);
    expect(await attempt("admin", "x")).toBe("wrong:2");
    expect(await attempt("admin", "s3cret")).toBe("OK");
  });
  it("a successful login resets earlier failures", async () => {
    await attempt("admin", "x"); await attempt("admin", "x");
    expect(await attempt("admin", "s3cret")).toBe("OK");
    expect(await attempt("admin", "x")).toBe("wrong:2");
  });
  it("one client's lock does not affect another", async () => {
    await attempt("admin", "x"); await attempt("admin", "x"); await attempt("admin", "x");
    hdrs.set("x-forwarded-for", "99.99.99.99");
    expect(await attempt("admin", "s3cret")).toBe("OK");
  });
});

describe("session cookie", () => {
  const stored = () => jar.get("sp_session")!.value;
  it("is false without a cookie or without SESSION_SECRET", async () => {
    expect(await isLoggedIn()).toBe(false);
    await attempt("admin", "s3cret");
    vi.stubEnv("SESSION_SECRET", "");
    expect(await isLoggedIn()).toBe(false);
  });
  it("rejects a tampered expiry or signature", async () => {
    await attempt("admin", "s3cret");
    const [exp, sig] = stored().split(".");
    jar.set("sp_session", { value: `${Number(exp) + 99999}.${sig}`, options: {} });
    expect(await isLoggedIn()).toBe(false);
    jar.set("sp_session", { value: `${exp}.${"0".repeat(sig.length)}`, options: {} });
    expect(await isLoggedIn()).toBe(false);
    jar.set("sp_session", { value: "garbage", options: {} });
    expect(await isLoggedIn()).toBe(false);
  });
  it("rejects a cookie signed with another secret", async () => {
    await attempt("admin", "s3cret");
    vi.stubEnv("SESSION_SECRET", "another-secret");
    expect(await isLoggedIn()).toBe(false);
  });
  it("expires after 12 hours", async () => {
    await attempt("admin", "s3cret");
    await vi.advanceTimersByTimeAsync(12 * 3600 * 1000 - 5000);
    expect(await isLoggedIn()).toBe(true);
    await vi.advanceTimersByTimeAsync(10000);
    expect(await isLoggedIn()).toBe(false);
  });
});
