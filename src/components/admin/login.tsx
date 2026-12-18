"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LockKeyhole, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { ThemeToggle } from "@/components/theme";
export function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.get("username"),
          password: form.get("password"),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not sign in.");
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not sign in.");
      setBusy(false);
    }
  }
  return (
    <main id="main" className="admin-login">
      <div className="admin-login-tools">
        <Link href="/">Back to portfolio</Link>
        <ThemeToggle />
      </div>
      <div className="admin-login-card">
        <span className="admin-login-icon">
          <LockKeyhole size={27} />
        </span>
        <p className="admin-eyebrow">YOUR PORTFOLIO, YOUR WORDS</p>
        <h1>Welcome back.</h1>
        <p className="admin-login-intro">
          Sign in to update your work, share new ideas, and make this space your
          own.
        </p>
        <form onSubmit={submit}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            autoComplete="username"
            required
            maxLength={200}
          />
          <label htmlFor="password">Password</label>
          <div className="password-field">
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
              maxLength={500}
            />
            <button
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {error && (
            <p className="admin-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="admin-button admin-primary"
            disabled={busy}
            type="submit"
          >
            {busy && <LoaderCircle size={17} className="admin-spin" />}
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="admin-login-note">
          Only you can publish changes. Visitors see your published portfolio.
        </p>
      </div>
    </main>
  );
}
