"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LogOut } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  username: z.email("Enter a valid email address.").max(254).optional(),
  password: z.string().min(1, "Enter your password.").max(256).optional(),
  code: z
    .string()
    .regex(
      /^(?:[0-9]{6}|[0-9a-f]{32})$/,
      "Enter a six-digit code or a recovery code.",
    )
    .optional(),
});
type Fields = z.infer<typeof schema>;

async function submit(action: "login" | "mfa" | "logout", data: Fields) {
  try {
    const token = await fetch("/api/v1/auth/csrf", { cache: "no-store" });
    if (!token.ok) throw Error();
    const csrf = await token.json();
    const response = await fetch("/api/v1/auth/" + action, {
      method: "POST",
      body: new URLSearchParams(data),
      headers: { "X-CSRF-TOKEN": csrf.token },
    });
    if (response.status === 204) {
      window.location.replace("/");
      return "";
    }
    if (response.status === 429)
      return "Too many attempts. Please wait a few minutes and try again.";
    if (response.status === 403)
      return "Your session changed. Refresh the page and try again.";
    if (response.status === 401)
      return action === "mfa"
        ? "The code is invalid or expired. Try a new code."
        : "We couldn’t sign you in. Check your email and password.";
  } catch {
    // Keep connection details out of the UI.
  }
  return "Couldn’t connect to the showroom. Please try again.";
}

export function SignOut() {
  const [error, setError] = useState("");
  return (
    <>
      <button
        className="exit"
        type="button"
        onClick={async () => setError(await submit("logout", {}))}
      >
        <LogOut size={16} />
        Sign out
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}

export function AccessForm({ pending }: { pending: boolean }) {
  const [visible, toggle] = useState(false);
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<Fields>({ resolver: zodResolver(schema) });
  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (values) => {
        setMessage("");
        setMessage(await submit(pending ? "mfa" : "login", values));
      })}
    >
      {pending ? (
        <>
          <label htmlFor="code">Verification code</label>
          <input
            {...register("code")}
            id="code"
            autoComplete="one-time-code"
            maxLength={32}
            aria-invalid={!!errors.code}
            aria-describedby="code-error"
          />
          <p id="code-error" role="alert">
            {errors.code?.message}
          </p>
        </>
      ) : (
        <>
          <label htmlFor="email">Email address</label>
          <input
            {...register("username")}
            type="email"
            id="email"
            placeholder="you@example.com"
            autoComplete="username"
            maxLength={254}
            aria-invalid={!!errors.username}
            aria-describedby="email-error"
          />
          <p id="email-error" role="alert">
            {errors.username?.message}
          </p>
          <label htmlFor="password">Password</label>
          <div className="password">
            <input
              {...register("password")}
              type={visible ? "text" : "password"}
              id="password"
              placeholder="Enter your password"
              maxLength={256}
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              aria-describedby="password-error"
            />
            <button
              type="button"
              onClick={() => toggle(!visible)}
              aria-label={visible ? "Hide password" : "Show password"}
            >
              {visible ? <EyeOff /> : <Eye />}
            </button>
          </div>
          <p id="password-error" role="alert">
            {errors.password?.message}
          </p>
        </>
      )}
      <p role="alert">{message}</p>
      <button className="action" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Checking…" : pending ? "Verify code" : "Sign in"}
        <ArrowRight size={20} />
      </button>
      {pending ? (
        <SignOut />
      ) : (
        <Link className="exit" href="/access">
          Forgot password?
        </Link>
      )}
    </form>
  );
}
