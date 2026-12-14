import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { FormsDemo } from "@/app/dev/components/demos/Forms";
import { PasswordField, passwordStrength } from "@/components/ui/PasswordField";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { Switch } from "@/components/ui/Switch";
import { Textarea } from "@/components/ui/Textarea";
import { TextField } from "@/components/ui/TextField";

import { axe } from "../axe";

describe("form fields", () => {
  it("renders every field without accessibility violations", async () => {
    const { container } = render(<FormsDemo />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("ties the label, hint and error to the input", () => {
    render(<TextField label="Email" required hint="University address." error="Enter an email." />);
    const input = screen.getByRole("textbox", { name: /Email\s*\(required\)/ });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter an email. University address.");
  });

  it("shows and hides the password from the keyboard", async () => {
    const user = userEvent.setup();
    render(<PasswordField label="Password" showStrength />);
    const input = screen.getByLabelText("Password");
    await user.type(input, "abc");
    expect(screen.getByText("Password strength: Too short")).toBeInTheDocument();
    await user.tab();
    await user.keyboard("{Enter}");
    expect(input).toHaveAttribute("type", "text");
    expect(screen.getByRole("button", { name: "Hide password" })).toHaveFocus();
  });

  it("scores longer mixed passwords higher", () => {
    expect(passwordStrength("abcdefgh")).toBe(1);
    expect(passwordStrength("Abcdefg1!xyz")).toBe(4);
  });

  it("counts characters and flags text over the limit without cutting it", async () => {
    const user = userEvent.setup();
    render(<Textarea label="Title" limit={5} />);
    const box = screen.getByRole("textbox", { name: "Title" });
    await user.type(box, "abc");
    expect(screen.getByText("3 / 5 characters")).toBeInTheDocument();
    await user.type(box, "defg");
    expect(box).toHaveValue("abcdefg");
    expect(box).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("2 characters over the limit of 5")).toBeInTheDocument();
  });

  it("counts a value set through the ref, as form libraries do", () => {
    const ref = (node: HTMLTextAreaElement | null) => {
      if (node) node.value = "draft";
    };
    render(<Textarea label="Body" limit={100} ref={ref} />);
    expect(screen.getByText("5 / 100 characters")).toBeInTheDocument();
  });

  it("moves between radios with arrow keys and toggles the switch with Space", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <>
        <RadioGroup
          legend="Role"
          name="role"
          defaultValue="a"
          onChange={onChange}
          options={[
            { value: "a", label: "Student" },
            { value: "b", label: "Mentor" },
          ]}
        />
        <Switch label="Notify me" />
      </>,
    );
    await user.tab();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Mentor" })).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
    await user.tab();
    await user.keyboard(" ");
    expect(screen.getByRole("switch", { name: "Notify me" })).toBeChecked();
  });
});
