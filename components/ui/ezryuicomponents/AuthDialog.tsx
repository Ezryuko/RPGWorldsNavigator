"use client";

import { useState, type FormEvent } from "react";
import { authClient } from "@/src/lib/auth-client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AuthDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type AuthMode = "login" | "register";

export default function AuthDialog({ open, onOpenChange }: AuthDialogProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [username, setUsername] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function changeMode(newMode: AuthMode) {
    setMode(newMode);
    setError("");
  }

  async function handleGoogleSignIn() {
    setError("");
    setLoading(true);

    try {
        const { error } = await authClient.signIn.social({
            provider: "google",
            callbackURL: "/",
        });

        if (error) {
            setError(error.message ?? "Google authentication failed.");
        }
    } catch {
        setError("An unexpected error occurred.");
    } finally {
        setLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (mode === "register") {
        const { error } = await authClient.signUp.email({
          name: username,
          username,
          email,
          password,
        });

        if (error) {
          setError(error.message ?? "Registration failed.");
          return;
        }
      } else {
        const result = identifier.includes("@")
          ? await authClient.signIn.email({
              email: identifier,
              password,
            })
          : await authClient.signIn.username({
              username: identifier,
              password,
            });

        if (result.error) {
          setError(result.error.message ?? "Login failed.");
          return;
        }
      }

      onOpenChange(false);
    } catch {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          setError("");
        }
        onOpenChange(isOpen);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </DialogTitle>

          <DialogDescription className="text-center">
            {mode === "login"
              ? "Enter your world."
              : "Start creating your world."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 rounded-lg bg-muted p-1">
          <Button
            type="button"
            variant={mode === "login" ? "default" : "ghost"}
            onClick={() => changeMode("login")}
          >
            Login
          </Button>

          <Button
            type="button"
            variant={mode === "register" ? "default" : "ghost"}
            onClick={() => changeMode("register")}
          >
            Register
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === "register" && (
            <>
              <div className="flex flex-col gap-2">
                <Label htmlFor="auth-username">Username</Label>
                <Input
                  id="auth-username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  minLength={3}
                  maxLength={30}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="auth-email">Email</Label>
                <Input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          {mode === "login" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="auth-identifier">Email or username</Label>
              <Input
                id="auth-identifier"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="auth-password">Password</Label>
            <Input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign in"
                : "Create account"}
          </Button>
        </form>

        <div className="relative flex items-center">
          <div className="flex-1 border-t" />
          <span className="px-3 text-xs text-muted-foreground">
              OR
          </span>
          <div className="flex-1 border-t" />
        </div>

        <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleGoogleSignIn}
            disabled={loading}
        >
            Continue with Google
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            type="button"
            className="font-medium text-primary underline-offset-4 hover:underline"
            onClick={() =>
              changeMode(mode === "login" ? "register" : "login")
            }
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}