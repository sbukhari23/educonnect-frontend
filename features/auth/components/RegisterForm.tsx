"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Link } from "@/components/ui/Link";
import { PasswordField } from "@/components/ui/PasswordField";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { TextField } from "@/components/ui/TextField";
import { ApiError, userMessage } from "@/lib/api/errors";
import { signUp } from "@/lib/auth/client";
import { PASSWORD_MIN_LENGTH } from "@/lib/limits";
import { type legalDocs, routes } from "@/lib/routes";
import { useHydrated } from "@/lib/useHydrated";

import { registerSchema, type RegisterValues } from "../schemas";

const roles = [
  { value: "student", label: "Student" },
  { value: "peer_mentor", label: "Peer Mentor" },
] as const;

const summaryFields = ["name", "email", "password", "terms"] as const;
const fieldId = (name: string) => `register-${name}`;

const legalLink = (doc: keyof typeof legalDocs, label: string) => (
  <Link href={routes.legal(doc)} target="_blank">
    {label}
    <span className="sr-only"> (opens in a new tab)</span>
  </Link>
);

export function RegisterForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const hydrated = useHydrated();
  const [failure, setFailure] = useState<string>();
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", role: "student", terms: false },
  });

  const submit = handleSubmit(async ({ name, email, password, role }) => {
    setFailure(undefined);
    try {
      await signUp({ name, email, password, role });
    } catch (error) {
      if (error instanceof ApiError && error.status === 422) {
        setError(
          "email",
          { message: "An account with this email already exists. Log in instead." },
          { shouldFocus: true },
        );
        return;
      }
      setFailure(userMessage(error));
      return;
    }
    setDone(true);
    queryClient.clear();
    router.replace(routes.communities);
    router.refresh();
  });

  const invalid = summaryFields.filter((name) => errors[name]);

  return (
    <form method="post" noValidate onSubmit={submit} className="flex flex-col gap-4">
      <p className="text-body-sm text-content-secondary">
        All fields are required unless marked optional.
      </p>
      {failure && <InlineAlert tone="danger">{failure}</InlineAlert>}
      {invalid.length > 0 && (
        <InlineAlert tone="danger" title="Check these fields">
          <ul className="flex flex-col gap-1">
            {invalid.map((name) => (
              <li key={name}>
                <a href={`#${fieldId(name)}`} className="underline">
                  {errors[name]?.message}
                </a>
              </li>
            ))}
          </ul>
        </InlineAlert>
      )}
      <TextField
        id={fieldId("name")}
        label="Full name"
        required
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
      <TextField
        id={fieldId("email")}
        label="Email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@email.com"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        id={fieldId("password")}
        label="Password"
        required
        showStrength
        autoComplete="new-password"
        hint={`At least ${PASSWORD_MIN_LENGTH} characters.`}
        error={errors.password?.message}
        {...register("password")}
      />
      <RadioGroup legend="I am joining as" options={roles} {...register("role")} />
      <Checkbox
        id={fieldId("terms")}
        label={
          <>
            I accept the {legalLink("terms", "Terms")}, {legalLink("privacy", "Privacy policy")} and{" "}
            {legalLink("guidelines", "Community guidelines")}
          </>
        }
        error={errors.terms?.message}
        {...register("terms")}
      />
      <Button type="submit" fullWidth loading={isSubmitting || done} disabled={!hydrated}>
        Create account
      </Button>
      <p>
        <Link href={routes.login} variant="standalone">
          Already registered? Log in
        </Link>
      </p>
    </form>
  );
}
