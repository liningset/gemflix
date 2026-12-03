import { cleanup, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import LoginForm from "./LoginForm";
import { userEvent } from "@testing-library/user-event";
import { login } from "../api";
import { renderForm } from "@/test/utils";

beforeEach(() => cleanup());

describe("Login form tests", () => {
  it("should render the form elements", () => {
    renderForm(<LoginForm />);

    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument();
  });

  it("should invalidate bad input", async () => {
    renderForm(<LoginForm />);

    const emailField = screen.getByLabelText("Email address");
    const PasswordField = screen.getByLabelText("Password");
    const submitBtn = screen.getByRole("button", { name: "Log in" });

    const user = userEvent.setup();

    await user.click(submitBtn);

    expect(emailField).toHaveAttribute("aria-invalid", "true");
    expect(PasswordField).toHaveAttribute("aria-invalid", "true");

    await user.type(emailField, "abc@");
    await user.type(PasswordField, "12345");

    expect(emailField).toHaveAttribute("aria-invalid", "true");
    expect(PasswordField).toHaveAttribute("aria-invalid", "true");

    await user.type(PasswordField, "123456789abcdefghijklmnopqrstu");
    expect(PasswordField).toHaveAttribute("aria-invalid", "true");
  });

  it("should update field validity when input changes", async () => {
    renderForm(<LoginForm />);

    const emailField = screen.getByLabelText("Email address");
    const passwordField = screen.getByLabelText("Password");
    const submitBtn = screen.getByRole("button", { name: "Log in" });

    const user = userEvent.setup();

    await user.type(emailField, "abc@def.com");
    await user.type(passwordField, "12345");
    await user.click(submitBtn);

    expect(emailField).toHaveAttribute("aria-invalid", "false");
    expect(passwordField).toHaveAttribute("aria-invalid", "true");

    await user.type(passwordField, "678NowItsLonger");

    expect(passwordField).toHaveAttribute("aria-invalid", "false");

    await user.clear(emailField);

    expect(emailField).toHaveAttribute("aria-invalid", "true");

    await user.type(emailField, "another@example.com");

    expect(emailField).toHaveAttribute("aria-invalid", "false");

    expect(login).not.toHaveBeenCalled();
  });

  it("should submit login with right credentials", async () => {
    renderForm(<LoginForm />);

    const emailField = screen.getByLabelText("Email address");
    const passwordField = screen.getByLabelText("Password");
    const submitBtn = screen.getByRole("button", { name: "Log in" });

    const user = userEvent.setup();

    await user.click(submitBtn);
    expect(login).not.toHaveBeenCalled();

    await user.type(emailField, "abcd@efgh.com");
    await user.type(passwordField, "12345678abc");
    await user.click(submitBtn);

    expect(login).toHaveBeenCalledTimes(1);
    expect(login).toHaveBeenCalledWith({
      email: "abcd@efgh.com",
      password: "12345678abc",
    });
  });
});
