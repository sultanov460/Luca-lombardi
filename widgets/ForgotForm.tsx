"use client";

import { AuthPhoto } from "@/components/AuthPhoto";
import { firebaseAuth } from "@/lib/firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";

export const ForgotForm = () => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    setEmailError(null);
    setErrorMessage(null);
    setSuccessMessage(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setEmailError(null);
    setErrorMessage(null);
    setSuccessMessage(null);

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setEmailError("Email is required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      await sendPasswordResetEmail(firebaseAuth, trimmedEmail);

      setSuccessMessage(
        "We sent a password reset link to your email. Please check your inbox.",
      );
      setEmail("");
    } catch (err: unknown) {
      console.error("Reset password failed:", err);
      setErrorMessage("Failed to send reset link. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-[80svh] lg:grid-cols-2">
      <AuthPhoto />
      <div className="gutter flex items-center py-14 md:py-20">
        <div className="rise mx-auto w-full max-w-md">
          <div className="grid grid-cols-1 gap-5 ">
            <h1 className="display mb-2 text-5xl md:text-6xl">
              Forgot Password
            </h1>

            <p className="text-soft">
              Enter your email and we&apos;ll send you a link to reset your
              password.
            </p>

            {errorMessage && (
              <div role="alert" className="alert-error">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5">
              <div className="flex flex-col">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  aria-label="Email"
                  value={email}
                  onChange={handleChange}
                  autoComplete="email"
                  className="field"
                />
                {emailError && (
                  <span className="mt-1.5 text-wine">
                    {emailError}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn w-full"
              >
                {isSubmitting ? "Sending..." : "Send Reset Link"}
              </button>

              <div className="text-center text-sm">
                <Link
                  href="/login"
                  className="link font-medium"
                >
                  Back to Sign In
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
