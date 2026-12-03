import { cleanup, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { userEvent } from "@testing-library/user-event";
import { signup } from "../api";
import { renderForm } from "@/test/utils";
import SignupForm from "./SignupForm";

beforeEach(() => cleanup());

describe("Signup form tests", () => {
  it("should render the form elements", () => {
    renderForm(<SignupForm />);

    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Create account" }),
    ).toBeInTheDocument();
  });

  it("should invalidate bad input", async () => {
    renderForm(<SignupForm />);

    const emailField = screen.getByLabelText("Email address");
    const passwordField = screen.getByLabelText("Password");
    const confirmField = screen.getByLabelText("Confirm password");
    const submitBtn = screen.getByRole("button", { name: "Create account" });

    const user = userEvent.setup();

    await user.click(submitBtn);

    expect(emailField).toHaveAttribute("aria-invalid", "true");
    expect(passwordField).toHaveAttribute("aria-invalid", "true");

    await user.type(emailField, "abc@");
    await user.type(passwordField, "12345");

    expect(emailField).toHaveAttribute("aria-invalid", "true");
    expect(passwordField).toHaveAttribute("aria-invalid", "true");

    await user.type(passwordField, "thisPasswordIsDeliberatelyLong");
    expect(passwordField).toHaveAttribute("aria-invalid", "true");
    expect(confirmField).toHaveAttribute("aria-invalid", "true");
  });

  it("should update field validity when input changes", async () => {
    renderForm(<SignupForm />);

    const emailField = screen.getByLabelText("Email address");
    const passwordField = screen.getByLabelText("Password");
    const confirmField = screen.getByLabelText("Confirm password");
    const submitBtn = screen.getByRole("button", { name: "Create account" });

    const user = userEvent.setup();

    await user.type(emailField, "abc@def.com");
    await user.type(passwordField, "12345");
    await user.click(submitBtn);

    expect(emailField).toHaveAttribute("aria-invalid", "false");
    expect(passwordField).toHaveAttribute("aria-invalid", "true");

    await user.type(passwordField, "678NowItsLonger");
    await user.type(confirmField, "12345678NowItsLong");

    expect(passwordField).toHaveAttribute("aria-invalid", "false");
    expect(confirmField).toHaveAttribute("aria-invalid", "true");

    await user.type(confirmField, "er");

    expect(confirmField).toHaveAttribute("aria-invalid", "false");

    await user.clear(emailField);

    expect(emailField).toHaveAttribute("aria-invalid", "true");

    await user.type(emailField, "another@example.com");

    expect(emailField).toHaveAttribute("aria-invalid", "false");

    expect(signup).not.toHaveBeenCalled();
  });

  it("should submit signup with right credentials", async () => {
    renderForm(<SignupForm />);

    const emailField = screen.getByLabelText("Email address");
    const passwordField = screen.getByLabelText("Password");
    const confirmField = screen.getByLabelText("Confirm password");
    const submitBtn = screen.getByRole("button", { name: "Create account" });

    const user = userEvent.setup();

    await user.click(submitBtn);
    expect(signup).not.toHaveBeenCalled();

    await user.type(emailField, "abcd@efgh.com");
    await user.type(passwordField, "12345678abc");
    await user.type(confirmField, "12345678abc");
    await user.click(submitBtn);

    expect(signup).toHaveBeenCalledTimes(1);
    expect(signup).toHaveBeenCalledWith({
      email: "abcd@efgh.com",
      password: "12345678abc",
    });
  });
});
