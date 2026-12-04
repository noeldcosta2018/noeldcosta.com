import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { NextRequest } from "next/server";
import { POST } from "./route";

// The site assistant answers with Claude only. When Claude is not configured
// or fails, the visitor gets the booking fallback.

const ask = (ip: string) =>
  new Request("http://localhost/api/chat/", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify({ messages: [{ role: "user", content: "What does Noel do?" }], page: "/" }),
  }) as unknown as NextRequest;

const claudeOk = () => Response.json({ content: [{ type: "text", text: "From Claude" }] });
const failed = (status: number) => new Response('{"error":{"message":"Authentication Fails"}}', { status });

describe("POST /api/chat", () => {
  const env = { ...process.env };
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    delete process.env.ANTHROPIC_API_KEY;
    fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  afterEach(() => {
    process.env = { ...env };
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("answers with Claude, trimming the key as pasted into a dashboard", async () => {
    process.env.ANTHROPIC_API_KEY = '  "anthropic-test"\n';
    fetchMock.mockResolvedValueOnce(claudeOk());
    const body = await (await POST(ask("10.0.0.1"))).json();
    expect(body.reply).toBe("From Claude");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.anthropic.com/v1/messages");
    expect(fetchMock.mock.calls[0][1].headers["x-api-key"]).toBe("anthropic-test");
  });

  it("shows the booking fallback when Claude fails, and logs the status without the key", async () => {
    process.env.ANTHROPIC_API_KEY = "sk-ant-secret-value";
    fetchMock.mockResolvedValueOnce(failed(401));
    const body = await (await POST(ask("10.0.0.2"))).json();
    expect(body.unavailable).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const logged = vi.mocked(console.error).mock.calls.flat().join(" ");
    expect(logged).toContain("Claude HTTP 401");
    expect(logged).not.toContain("sk-ant-secret-value");
  });

  it("shows the booking fallback without calling any provider when no key is set", async () => {
    const body = await (await POST(ask("10.0.0.3"))).json();
    expect(body.unavailable).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
