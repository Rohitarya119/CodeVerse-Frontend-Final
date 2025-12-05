"use client";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Eye, EyeOff, Loader2 } from "lucide-react";
const universities = [
  "IIT Delhi",
  "IIT Bombay",
  "IIT Madras",
  "IIT Kanpur",
  "NIT Trichy",
  "NIT Warangal",
  "BITS Pilani",
  "VIT Vellore",
  "Other"
];
export function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1e3));
    setIsLoading(false);
    navigate("/dashboard");
  };
  return <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First name</Label>
          <Input id="firstName" placeholder="John" required className="h-11 bg-secondary" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last name</Label>
          <Input id="lastName" placeholder="Doe" required className="h-11 bg-secondary" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="name@example.com" required className="h-11 bg-secondary" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="university">University</Label>
        <Select required>
          <SelectTrigger className="h-11 bg-secondary">
            <SelectValue placeholder="Select your university" />
          </SelectTrigger>
          <SelectContent>
            {universities.map((uni) => <SelectItem key={uni} value={uni.toLowerCase().replace(/\s+/g, "-")}>
                {uni}
              </SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Input
    id="password"
    type={showPassword ? "text" : "password"}
    placeholder="Create a password"
    required
    className="h-11 bg-secondary pr-10"
  />
          <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
  >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <p className="text-xs text-muted-foreground">Must be at least 8 characters</p>
      </div>

      <Button type="submit" className="h-11 w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
        {isLoading ? <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating account...
          </> : "Create account"}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        By creating an account, you agree to our{" "}
        <a href="#" className="text-primary hover:underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="text-primary hover:underline">
          Privacy Policy
        </a>
      </p>
    </form>;
}
