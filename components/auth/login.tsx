"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building2, Users, Loader2, AlertCircle } from "lucide-react";

type UserRole = "government" | "ngo" | null;

// Fake user database
const FAKE_USERS = [
  {
    email: "admin@government.gov",
    password: "gov123",
    role: "government" as const,
    name: "Government Admin",
  },
  {
    email: "officer@government.gov",
    password: "gov456",
    role: "government" as const,
    name: "Government Officer",
  },
  {
    email: "admin@ngo.org",
    password: "ngo123",
    role: "ngo" as const,
    name: "NGO Admin",
  },
  {
    email: "coordinator@ngo.org",
    password: "ngo456",
    role: "ngo" as const,
    name: "NGO Coordinator",
  },
];

export function LoginForm() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Find user with matching credentials and role
    const user = FAKE_USERS.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password &&
        u.role === selectedRole
    );

    if (user) {
      // Store user info (for demo purposes - use proper auth in production)
      localStorage.setItem(
        "user",
        JSON.stringify({
          email: user.email,
          name: user.name,
          role: user.role,
        })
      );

      // Navigate based on role
      if (user.role === "government") {
        router.push("/government");
      } else if (user.role === "ngo") {
        router.push("/ngo");
      }
    } else {
      setError(
        "Invalid email, password, or organization type. Please try again."
      );
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
          Secure Access Portal
        </CardTitle>
        <CardDescription className="text-muted-foreground text-pretty">
          Sign in to access government and NGO resources
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Role Selection */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">
            Select Your Organization Type
          </Label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedRole("government");
                setError("");
              }}
              className={`
                flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all
                ${
                  selectedRole === "government"
                    ? "border-accent bg-accent/10 text-accent-foreground"
                    : "border-border bg-card hover:border-accent/50 text-card-foreground"
                }
              `}
            >
              <Building2 className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">Government</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedRole("ngo");
                setError("");
              }}
              className={`
                flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all
                ${
                  selectedRole === "ngo"
                    ? "border-accent bg-accent/10 text-accent-foreground"
                    : "border-border bg-card hover:border-accent/50 text-card-foreground"
                }
              `}
            >
              <Users className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">NGO</span>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="name@organization.gov"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              required
              disabled={isLoading}
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <a
                href="#"
                className="text-sm text-accent hover:underline focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm"
              >
                Forgot password?
              </a>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              required
              disabled={isLoading}
              className="h-11"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-11 font-medium"
            disabled={!selectedRole || isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Or</span>
          </div>
        </div>

        {/* Google Sign In */}
        <Button
          variant="outline"
          className="w-full h-11 bg-transparent"
          type="button"
          disabled={isLoading}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
          </svg>
          Sign in with Google
        </Button>

        {/* Demo Credentials Info */}
        {/* <div className="p-4 bg-muted/50 rounded-lg border border-border">
          <p className="text-xs font-medium text-muted-foreground mb-2">
            Demo Credentials:
          </p>
          <div className="space-y-2 text-xs text-muted-foreground">
            <div>
              <span className="font-medium">Government:</span>
              <br />
              admin@government.gov / gov123
            </div>
            <div>
              <span className="font-medium">NGO:</span>
              <br />
              admin@ngo.org / ngo123
            </div>
          </div>
        </div> */}
      </CardContent>
    </Card>
  );
}
