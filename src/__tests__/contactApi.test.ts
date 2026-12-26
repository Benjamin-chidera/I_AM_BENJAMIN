import { render } from "@react-email/components";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OwnerNotificationEmail } from "../../emails/OwnerNotificationEmail";
import { VisitorAutoReplyEmail } from "../../emails/VisitorAutoReplyEmail";

const mockSend = vi.fn();

vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: mockSend,
    },
  })),
}));

import handler, { validateContactPayload } from "../../api/contact";

interface MockResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
  res: VercelResponse;
}

const createMockResponse = (): MockResponse => {
  const state: MockResponse = {
    statusCode: 200,
    headers: {},
    body: null,
    res: {} as VercelResponse,
  };

  state.res = {
    setHeader(name: string, value: string) {
      state.headers[name] = value;
      return state.res;
    },
    status(code: number) {
      state.statusCode = code;
      return state.res;
    },
    json(payload: unknown) {
      state.body = payload;
      return state.res;
    },
  } as unknown as VercelResponse;

  return state;
};

const createMockRequest = (
  overrides: Partial<VercelRequest> = {}
): VercelRequest =>
  ({
    method: "POST",
    headers: { "x-forwarded-for": "203.0.113.10" },
    body: {
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Interested in collaborating on a LangGraph multi-agent system.",
      website: "",
    },
    ...overrides,
  }) as VercelRequest;

describe("Contact API & React Email templates", () => {
  beforeEach(() => {
    mockSend.mockReset();
    process.env.RESEND_API_KEY = "re_test_mock_key";
    process.env.CONTACT_TO_EMAIL = "discoverbenix@gmail.com";
    process.env.CONTACT_FROM_EMAIL = "Benjamin Chidera <hello@discoverbenix.com>";
  });

  it("validates contact payloads cleanly", () => {
    expect(validateContactPayload(null)).toBe("Invalid request payload.");
    expect(
      validateContactPayload({
        name: "A",
        email: "ada@example.com",
        message: "Valid message longer than ten chars.",
      })
    ).toMatch(/Name must be between/);
    expect(
      validateContactPayload({
        name: "Ada Lovelace",
        email: "not-an-email",
        message: "Valid message longer than ten chars.",
      })
    ).toBe("Please enter a valid email address.");
    expect(
      validateContactPayload({
        name: "Ada Lovelace",
        email: "ada@example.com",
        message: "Short",
      })
    ).toMatch(/Message must be between/);
    expect(
      validateContactPayload({
        name: "Ada Lovelace",
        email: "ada@example.com",
        message: "Valid message longer than ten chars.",
      })
    ).toBeNull();
  });

  it("rejects non-POST methods with 405", async () => {
    const mock = createMockResponse();
    await handler(createMockRequest({ method: "GET" }), mock.res);

    expect(mock.statusCode).toBe(405);
    expect(mock.headers.Allow).toBe("POST");
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("silently ignores honeypot bot submissions without sending emails", async () => {
    const mock = createMockResponse();
    await handler(
      createMockRequest({
        body: {
          name: "Bot",
          email: "bot@spam.example",
          message: "Buy cheap links right now!",
          website: "https://spam.example",
        },
      }),
      mock.res
    );

    expect(mock.statusCode).toBe(200);
    expect(mock.body).toEqual({ ok: true });
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("sends owner notification and visitor auto-reply via Resend", async () => {
    mockSend.mockResolvedValue({ data: { id: "email_123" }, error: null });
    const mock = createMockResponse();

    await handler(
      createMockRequest({ headers: { "x-forwarded-for": "198.51.100.11" } }),
      mock.res
    );

    expect(mock.statusCode).toBe(200);
    expect(mock.body).toEqual({ ok: true, autoReplySent: true });
    expect(mockSend).toHaveBeenCalledTimes(2);

    const ownerCall = mockSend.mock.calls[0][0];
    expect(ownerCall.to).toBe("discoverbenix@gmail.com");
    expect(ownerCall.replyTo).toBe("ada@example.com");
    expect(ownerCall.subject).toBe("[Portfolio] New message from Ada Lovelace");

    const replyCall = mockSend.mock.calls[1][0];
    expect(replyCall.to).toBe("ada@example.com");
    expect(replyCall.replyTo).toBe("discoverbenix@gmail.com");
    expect(replyCall.subject).toBe("Got your note — Benjamin Chidera");
  });

  it("renders both React Email templates to valid HTML", async () => {
    const replyHtml = await render(
      VisitorAutoReplyEmail({
        name: "Ada Lovelace",
        message: "Would love to discuss an AI engineering role.",
      })
    );
    expect(replyHtml).toContain("Hi Ada");
    expect(replyHtml).toContain("24–48 hours");
    expect(replyHtml).toContain("discoverbenix.com");

    const ownerHtml = await render(
      OwnerNotificationEmail({
        name: "Ada Lovelace",
        email: "ada@example.com",
        message: "Would love to discuss an AI engineering role.",
        receivedAt: "Sat, 26 Dec 2026 13:45:00 GMT",
      })
    );
    expect(ownerHtml).toContain("Ada Lovelace");
    expect(ownerHtml).toContain("ada@example.com");
    expect(ownerHtml).toContain("Reply to Ada Lovelace");
  });
});
