"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  MapPin,
  Building2,
  Calendar,
  Trophy,
  Flame,
  CheckCircle2,
  Target,
  Award,
  Code,
  Zap,
  Star,
  Shield,
  Medal,
  Edit,
  Github,
  Linkedin,
  Twitter
} from "lucide-react";
const badges = [
  { icon: Flame, label: "30 Day Streak", color: "text-orange-500", bgColor: "bg-orange-500/10", earned: true },
  { icon: Zap, label: "Speed Demon", color: "text-yellow-500", bgColor: "bg-yellow-500/10", earned: true },
  { icon: Target, label: "100 Solved", color: "text-green-500", bgColor: "bg-green-500/10", earned: true },
  { icon: Code, label: "DSA Master", color: "text-primary", bgColor: "bg-primary/10", earned: true },
  { icon: Trophy, label: "Battle Champion", color: "text-purple-500", bgColor: "bg-purple-500/10", earned: true },
  { icon: Star, label: "Rising Star", color: "text-blue-500", bgColor: "bg-blue-500/10", earned: true },
  { icon: Shield, label: "Defender", color: "text-red-500", bgColor: "bg-red-500/10", earned: false },
  { icon: Medal, label: "Legend", color: "text-amber-500", bgColor: "bg-amber-500/10", earned: false },
  { icon: Award, label: "Top 1%", color: "text-cyan-500", bgColor: "bg-cyan-500/10", earned: false }
];
const skills = [
  { name: "Arrays", level: 90 },
  { name: "Strings", level: 85 },
  { name: "Linked Lists", level: 78 },
  { name: "Trees", level: 65 },
  { name: "Graphs", level: 55 },
  { name: "Dynamic Programming", level: 45 }
];
const recentSubmissions = [
  { problem: "Two Sum", difficulty: "Easy", status: "Accepted", time: "2h ago", runtime: "52ms" },
  { problem: "Binary Tree Level Order", difficulty: "Medium", status: "Accepted", time: "5h ago", runtime: "8ms" },
  { problem: "LRU Cache", difficulty: "Hard", status: "Accepted", time: "1d ago", runtime: "156ms" },
  { problem: "Merge K Sorted Lists", difficulty: "Hard", status: "Wrong Answer", time: "2d ago", runtime: "-" },
  { problem: "Valid Parentheses", difficulty: "Easy", status: "Accepted", time: "3d ago", runtime: "4ms" }
];
const difficultyColors = {
  Easy: "text-green-500",
  Medium: "text-yellow-500",
  Hard: "text-red-500"
};
export default function ProfilePage() {
  return <div className="min-h-[calc(100vh-4rem)] bg-background">
    <div className="container mx-auto p-6 lg:p-8">
      <Card className="border-border bg-gradient-to-br from-primary/10 via-card to-accent/10">
        <CardContent className="p-8">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-background">
                <AvatarImage src="/professional-developer-portrait.png" />
                <AvatarFallback className="text-4xl">JD</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 rounded-full bg-primary p-2 text-primary-foreground hover:bg-primary/90">
                <Edit className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col items-center gap-4 md:flex-row">
                <h1 className="text-2xl font-bold">John Doe</h1>
                <Badge className="bg-primary/20 text-primary">Pro Member</Badge>
              </div>
              <p className="mt-2 text-muted-foreground">@johndoe_coder</p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground md:justify-start">
                <span className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  IIT Delhi
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  New Delhi, India
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Joined Jan 2024
                </span>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 md:justify-start">
                <Button variant="outline" size="icon" className="h-9 w-9 bg-transparent">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9 bg-transparent">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9 bg-transparent">
                  <Twitter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-lg bg-background/50 p-4">
                <p className="text-2xl font-bold text-primary">247</p>
                <p className="text-xs text-muted-foreground">Solved</p>
              </div>
              <div className="rounded-lg bg-background/50 p-4">
                <p className="text-2xl font-bold">1,847</p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
              <div className="rounded-lg bg-background/50 p-4">
                <p className="flex items-center justify-center gap-1 text-2xl font-bold">
                  <Flame className="h-5 w-5 text-orange-500" />
                  30
                </p>
                <p className="text-xs text-muted-foreground">Streak</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Problem Solving Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-lg bg-green-500/10 p-4 text-center">
                  <p className="text-3xl font-bold text-green-500">142</p>
                  <p className="text-sm text-muted-foreground">Easy</p>
                </div>
                <div className="rounded-lg bg-yellow-500/10 p-4 text-center">
                  <p className="text-3xl font-bold text-yellow-500">89</p>
                  <p className="text-sm text-muted-foreground">Medium</p>
                </div>
                <div className="rounded-lg bg-red-500/10 p-4 text-center">
                  <p className="text-3xl font-bold text-red-500">16</p>
                  <p className="text-sm text-muted-foreground">Hard</p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="mb-4 font-semibold">Skills</h4>
                <div className="space-y-4">
                  {skills.map((skill) => <div key={skill.name}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>)}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Recent Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentSubmissions.map((sub, i) => <div key={i} className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-4">
                    {sub.status === "Accepted" ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : <div className="h-5 w-5 rounded-full border-2 border-red-500" />}
                    <div>
                      <p className="font-medium">{sub.problem}</p>
                      <p className="text-sm text-muted-foreground">{sub.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm ${difficultyColors[sub.difficulty]}`}
                    >
                      {sub.difficulty}
                    </span>
                    <Badge
                      variant="secondary"
                      className={sub.status === "Accepted" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}
                    >
                      {sub.status}
                    </Badge>
                  </div>
                </div>)}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {badges.map((badge, i) => <div key={i} className={`flex flex-col items-center gap-2 ${!badge.earned && "opacity-30"}`}>
                  <div className={`rounded-full p-3 ${badge.bgColor}`}>
                    <badge.icon className={`h-5 w-5 ${badge.color}`} />
                  </div>
                  <span className="text-center text-xs">{badge.label}</span>
                </div>)}
              </div>
              <p className="mt-4 text-center text-sm text-muted-foreground">6 of 9 badges earned</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Rankings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-primary" />
                  <span>Global Rank</span>
                </div>
                <span className="font-bold">#1,234</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-blue-500" />
                  <span>University Rank</span>
                </div>
                <span className="font-bold">#42</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-green-500" />
                  <span>Contest Rating</span>
                </div>
                <span className="font-bold">1,847</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>;
}
