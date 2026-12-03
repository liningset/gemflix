import { vi } from "vitest";

vi.mock("@/features/auth/api", () => ({
  login: vi.fn().mockResolvedValue({ error: null }),
  signup: vi.fn().mockResolvedValue({ error: null }),
}));
