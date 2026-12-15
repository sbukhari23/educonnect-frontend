"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Link } from "@/components/ui/Link";
import { PasswordField } from "@/components/ui/PasswordField";
import { TextField } from "@/components/ui/TextField";
import { ApiError, userMessage } from "@/lib/api/errors";
import { signIn } from "@/lib/auth/client";
import { routes } from "@/lib/routes";
import { useHydrated } from "@/lib/useHydrated";

import { loginSchema, type LoginValues } from "../schemas";
import { isSuspension, rememberSuspension } from "../suspension";

/** One message for a wrong email or password, so neither is confirmed (FR-005). */
function loginMessage(error: unknown) {
  if (error instanceof ApiError && error.status === 401) return "Email or password is incorrect.";
  return userMessage(error);
}

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const hydrated = useHydrated();
  const [failure, setFailure] = useState<{ message: string }>();
  const [done, setDone] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (failure) alertRef.current?.focus();
  }, [failure]);

  const submit = handleSubmit(async (values) => {
    setFailure(undefined);
    try {
      await signIn(values);
    } catch (error) {
      if (isSuspension(error)) {
        rememberSuspension(error as ApiError);
        router.push(routes.suspended);
        return;
      }
      setFailure({ message: loginMessage(error) });
      return;
    }
    setDone(true);
    queryClient.clear();
    router.replace(next);
    router.refresh();
  });

  return (
    // method="post" keeps the password out of the address if the form is sent without scripts.
    <form method="post" noValidate onSubmit={submit} className="flex flex-col gap-4">
      {failure && (
        <div ref={alertRef} tabIndex={-1}>
          <InlineAlert tone="danger">{failure.message}</InlineAlert>
        </div>
      )}
      <TextField
        label="University email"
        type="email"
        autoComplete="email"
        placeholder="name@university.edu"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" fullWidth loading={isSubmitting || done} disabled={!hydrated}>
        Log in
      </Button>
      <p>
        <Link href={routes.register} variant="standalone">
          New here? Create an account
        </Link>
      </p>
    </form>
  );
}
