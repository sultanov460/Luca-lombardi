"use client";

import { AuthPhoto } from "@/components/AuthPhoto";
import { useAuth } from "@/hooks/useAuth";
import { signSchema } from "@/schemas/sign";
import type { LoginFormData } from "@/types/login";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { IoEye, IoEyeOff } from "react-icons/io5";
import z from "zod";
import { firebaseAuth } from "@/lib/firebase";
import { nextPath } from "@/lib/nextPath";
import { FirebaseError } from "firebase/app";

interface ErrorsState {
  email: string | null;
  password: string | null;
}

export const SignupForm = () => {
  const router = useRouter();
  const { handleGoogleLogin } = useAuth();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<ErrorsState>({
    email: null,
    password: null,
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [show, setShow] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
    setErrorMessage(null);
  }

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    const result = signSchema.safeParse(formData);
    if (!result.success) {
      const flattened = z.flattenError(result.error);
      const fieldErrors = flattened.fieldErrors;

      setErrors({
        email: fieldErrors.email?.[0] || null,
        password: fieldErrors.password?.[0] || null,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await createUserWithEmailAndPassword(
        firebaseAuth,
        result.data.email,
        result.data.password,
      );

      router.push(nextPath());
    } catch (err) {
      if (err instanceof FirebaseError) {
        const code = String(err?.code || "");
        if (code === "auth/email-already-in-use") {
          setErrorMessage("This email is already registered.");
        } else if (code === "auth/weak-password") {
          setErrorMessage("Weak password (minimum 6 characters).");
        } else if (code === "auth/invalid-email") {
          setErrorMessage("Invalid email address.");
        } else {
          setErrorMessage("Registration failed. Please try again.");
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleClick() {
    setErrorMessage(null);
    setIsGoogleSubmitting(true);
    try {
      await handleGoogleLogin();
      router.push(nextPath());
    } catch (err) {
      console.error("Google signup failed:", err);
      setErrorMessage(
        "Google sign-up failed. Please try again.",
      );
    } finally {
      setIsGoogleSubmitting(false);
    }
  }
  return (
    <div className="grid min-h-[80svh] lg:grid-cols-2">
      <AuthPhoto />
      <div className="gutter flex items-center py-14 md:py-20">
        <div className="rise mx-auto w-full max-w-md">
          <div className="grid grid-cols-1 gap-5 ">
            <h1 className="display mb-2 text-5xl md:text-6xl">
              Sign Up
            </h1>

            {errorMessage && (
              <div role="alert" className="alert-error">
                {errorMessage}
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleClick}
              disabled={isSubmitting || isGoogleSubmitting}
              className="flex min-h-13 w-full items-center justify-center gap-3 border border-line font-medium transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FcGoogle size={22} />
              {isGoogleSubmitting ? "Creating..." : "Sign up with Google"}
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-line" />
              <span className="text-soft">OR</span>
              <div className="h-px flex-1 bg-line" />
            </div>

            <form onSubmit={handleSignup} className="grid grid-cols-1 gap-5">
              <div className="flex flex-col relative">
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  className="field"
                  onChange={handleChange}
                  value={formData.email}
                  name="email"
                  autoComplete="email"
                />
                {errors.email && (
                  <span className="mt-1.5 text-wine">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="flex flex-col relative">
                <input
                  type={show ? "password" : "text"}
                  className="field pr-14"
                  placeholder="Password"
                  aria-label="Password"
                  onChange={handleChange}
                  name="password"
                  value={formData.password}
                  autoComplete="new-password"
                />
                {errors.password && (
                  <span className="mt-1.5 text-wine">
                    {errors.password}
                  </span>
                )}

                <button
                  type="button"
                  className="absolute top-1 right-1 grid size-11 place-items-center"
                  aria-label="Show or hide password"
                  onClick={() => setShow((s) => !s)}
                >
                  {show ? <IoEye size={20} /> : <IoEyeOff size={20} />}
                </button>
              </div>

              <button
                disabled={isSubmitting || isGoogleSubmitting}
                className="btn w-full"
              >
                {isSubmitting ? "Creating..." : "Signup"}
              </button>

              <span className="">
                Already have an account{" "}
                <Link
                  href={"/login"}
                  className="link font-medium"
                >
                  Sign in
                </Link>
              </span>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
