import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LoginForm } from "@/features/auth/components/LoginForm";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { SuspensionReason } from "@/features/auth/components/SuspensionReason";
import { ApiError } from "@/lib/api/errors";

import { axe } from "../axe";
import { queryWrapper } from "../query";

const router = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }));
const auth = vi.hoisted(() => ({ signIn: vi.fn(), signUp: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/auth/client", () => auth);

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
});

const failure = (status: number, message = "no") => new ApiError({ kind: "http", status, message });

async function logIn() {
  const user = userEvent.setup();
  const view = render(<LoginForm next="/c/CS-212" />, { wrapper: queryWrapper() });
  await user.type(screen.getByLabelText("University email"), "a@university.edu");
  await user.type(screen.getByLabelText("Password"), "password123");
  await user.click(screen.getByRole("button", { name: "Log in" }));
  return view;
}

describe("log in form", () => {
  it("asks for both fields without calling the server", async () => {
    const user = userEvent.setup();
    const { container } = render(<LoginForm next="/home" />, { wrapper: queryWrapper() });
    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(await screen.findByText("Enter your password.")).toBeInTheDocument();
    expect(screen.getByLabelText("University email")).toHaveFocus();
    expect(auth.signIn).not.toHaveBeenCalled();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("goes to the requested page", async () => {
    await logIn();
    expect(auth.signIn).toHaveBeenCalledWith({
      email: "a@university.edu",
      password: "password123",
    });
    expect(router.replace).toHaveBeenCalledWith("/c/CS-212");
  });

  it.each([
    [401, "Email or password is incorrect."],
    [429, "Too many attempts. Try again in 15 minutes."],
  ])("explains a %i answer and focuses the message", async (status, message) => {
    auth.signIn.mockRejectedValueOnce(failure(status));
    await logIn();
    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    expect(screen.getByRole("alert").parentElement).toHaveFocus();
    expect(router.replace).not.toHaveBeenCalled();
  });

  it("sends a suspended account to its page with the reason", async () => {
    auth.signIn.mockRejectedValueOnce(failure(403, "Your account has been suspended: Spam"));
    await logIn();
    expect(router.push).toHaveBeenCalledWith("/suspended");
    render(<SuspensionReason />);
    expect(screen.getByText("Spam")).toBeInTheDocument();
  });
});

async function register() {
  const user = userEvent.setup();
  const view = render(<RegisterForm />, { wrapper: queryWrapper() });
  await user.type(screen.getByLabelText(/Full name/), "Zara Ali");
  await user.type(screen.getByLabelText(/University email/), "zara@university.edu");
  await user.type(screen.getByLabelText(/^Password/), "password123");
  await user.click(screen.getByLabelText("Peer Mentor"));
  await user.click(screen.getByRole("checkbox"));
  await user.click(screen.getByRole("button", { name: "Create account" }));
  return view;
}

describe("register form", () => {
  it("lists what is missing", async () => {
    const user = userEvent.setup();
    const { container } = render(<RegisterForm />, { wrapper: queryWrapper() });
    await user.click(screen.getByRole("button", { name: "Create account" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Check these fields");
    expect(screen.getByRole("link", { name: "Enter your full name." })).toHaveAttribute(
      "href",
      "#register-name",
    );
    expect(auth.signUp).not.toHaveBeenCalled();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("creates the account and goes to the course list", async () => {
    await register();
    expect(auth.signUp).toHaveBeenCalledWith({
      name: "Zara Ali",
      email: "zara@university.edu",
      password: "password123",
      role: "peer_mentor",
    });
    expect(router.replace).toHaveBeenCalledWith("/c");
  });

  it("puts a taken email on the field", async () => {
    auth.signUp.mockRejectedValueOnce(failure(422));
    await register();
    expect(
      await screen.findAllByText("An account with this email already exists. Log in instead."),
    ).not.toHaveLength(0);
    expect(screen.getByLabelText(/University email/)).toHaveAttribute("aria-invalid", "true");
  });

  it("shows a server failure", async () => {
    auth.signUp.mockRejectedValueOnce(failure(500));
    await register();
    expect(await screen.findByRole("alert")).toHaveTextContent("The server had a problem.");
  });
});
