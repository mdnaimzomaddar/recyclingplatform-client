"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaEnvelope, FaEye, FaEyeSlash, FaLock, FaPhone, FaRecycle, FaScaleBalanced, FaTruck, FaUser } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { homeFor } from "@/lib/roles";
import { toast } from "react-toastify";

const points = [
  [FaTruck, "Pickup from your door, on the day you choose"],
  [FaScaleBalanced, "Pay for the weight we actually collect"],
  [FaRecycle, "See how much of it got recycled"],
];

function Field({ icon: Icon, label, children, ...props }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="input input-lg mt-1 w-full text-base font-normal">
        <Icon className="opacity-50" />
        <input {...props} required />
        {children}
      </span>
    </label>
  );
}

export default function AuthForm({ isRegister }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("error"))
      setError("Google sign-in failed. If you registered with this email before, log in with your password.");
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = Object.fromEntries(new FormData(e.target));
    const { error } = isRegister ? await authClient.signUp.email(form) : await authClient.signIn.email(form);
    if (error) {
      setError(error.message || "Please check your details and try again");
      toast.error(error.message || "Please check your details");
      return setLoading(false);
    }
    const { data } = await authClient.getSession();
    sessionStorage.setItem("flash", isRegister ? "Account created successfully" : "Logged in successfully");
    window.location.href = homeFor(data?.user.role);
  }

  async function google() {
    sessionStorage.setItem("flash", "Logged in successfully");
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/go", errorCallbackURL: "/login?from=google" });
    if (error) setError(error.message || "Google sign-in is not available");
  }

  return (
    <div className="grid overflow-hidden rounded-3xl border border-base-300 bg-white lg:grid-cols-2">
      <aside className="hidden flex-col justify-between gap-10 bg-primary p-10 text-primary-content lg:flex">
        <h2 className="text-4xl font-bold leading-tight">Clear the pile. Keep the planet a little cleaner.</h2>
        <ul className="space-y-5">
          {points.map(([Icon, text]) => (
            <li key={text} className="flex items-center gap-4">
              <span className="rounded-full bg-accent p-3 text-accent-content"><Icon /></span>
              {text}
            </li>
          ))}
        </ul>
      </aside>

      <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-10">
        <div>
          <h1 className="text-3xl font-bold">{isRegister ? "Create your account" : "Welcome back"}</h1>
          <p className="opacity-70">{isRegister ? "It takes less than a minute." : "Log in to manage your pickups."}</p>
        </div>
        <button type="button" onClick={google} className="btn btn-lg btn-outline w-full border-base-300 text-base">
          <FcGoogle size={22} /> Continue with Google
        </button>
        <div className="divider text-sm">or use email</div>
        {isRegister && (
          <>
            <Field icon={FaUser} label="Full name" name="name" autoComplete="name" />
            <Field icon={FaPhone} label="Phone number" name="phone" type="tel" autoComplete="tel" />
          </>
        )}
        <Field icon={FaEnvelope} label="Email address" name="email" type="email" autoComplete="email" />
        <Field icon={FaLock} label="Password" name="password" type={show ? "text" : "password"} minLength={8} autoComplete={isRegister ? "new-password" : "current-password"}>
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        </Field>
        {isRegister && (
          <p className="rounded-box bg-base-200 p-3 text-sm">
            This form creates a customer account. Want to work with us as an operator?{" "}
            <a className="link link-primary font-semibold" href="mailto:hello@ecocollect.example?subject=Operator application">
              Send us your name and phone number
            </a>
            , and our admin will set up your account.
          </p>
        )}
        {error && <p role="alert" className="alert alert-error alert-soft">{error}</p>}
        <button disabled={loading} className="btn btn-primary btn-lg w-full text-base">
          {loading ? <span className="loading loading-spinner" /> : isRegister ? "Create account" : "Log in"}
        </button>
        <p className="text-center text-sm">
          {isRegister ? "Already have an account? " : "New here? "}
          <Link className="link link-primary font-semibold" href={isRegister ? "/login" : "/register"}>
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </p>
      </form>
    </div>
  );
}