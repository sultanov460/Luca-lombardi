"use client";
import { AuthPhoto } from "@/components/AuthPhoto";
import { useAuth } from "@/hooks/useAuth";
import { signSchema } from "@/schemas/sign";
import type { LoginFormData } from "@/types/login";
import { FirebaseError } from "firebase/app";
import { signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { IoEye, IoEyeOff } from "react-icons/io5";
import z from "zod";
import { firebaseAuth } from "@/lib/firebase";
import { nextPath } from "@/lib/nextPath";

interface ErrorsState {
  email: string | null;
  password: string | null;
}

export const LoginForm = () => {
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

  const [show, setShow] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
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
      await signInWithEmailAndPassword(
        firebaseAuth,
        result.data.email,
        result.data.password,
      );

      router.push(nextPath());
    } catch (err) {
      if (err instanceof FirebaseError) {
        const code = String(err?.code || "");
        if (code === "auth/invalid-credential") {
          setErrorMessage("Invalid email or password.");
        } else {
          setErrorMessage("Login failed. Please try again.");
        }
      } else {
        setErrorMessage("Login failed. Please try again.");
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
      console.error("Google login failed:", err);
      setErrorMessage("Google sign-in failed. Please try again.");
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
              Sign In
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
              {isGoogleSubmitting ? "Signing in..." : "Continue with Google"}
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-line" />
              <span className="text-soft">OR</span>
              <div className="h-px flex-1 bg-line" />
            </div>

            <form onSubmit={handleLogin} className="grid grid-cols-1 gap-5">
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
                  autoComplete="current-password"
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

              <div className="flex items-center justify-between">
                <Link
                  href={"/forgot-password"}
                  className="link font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                disabled={isSubmitting || isGoogleSubmitting}
                className="btn w-full"
              >
                {isSubmitting ? "Signing in..." : "Login"}
              </button>

              <span className="">
                New here?{" "}
                <Link
                  href={"/signup"}
                  className="link font-medium"
                >
                  Create an account
                </Link>
              </span>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
