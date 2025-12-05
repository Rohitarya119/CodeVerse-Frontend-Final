"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, ArrowRight, ChevronUp, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
const topics = [
  { name: "Arrays", solved: 45, total: 50, color: "bg-green-500", trend: "up", change: 5 },
  { name: "Strings", solved: 32, total: 40, color: "bg-blue-500", trend: "up", change: 3 },
  { name: "Trees", solved: 18, total: 35, color: "bg-yellow-500", trend: "up", change: 2 },
  { name: "Graphs", solved: 12, total: 30, color: "bg-purple-500", trend: "down", change: 1 },
  { name: "Dynamic Programming", solved: 8, total: 40, color: "bg-red-500", trend: "up", change: 4 },
  { name: "Linked Lists", solved: 20, total: 25, color: "bg-cyan-500", trend: "same", change: 0 }
];
export function ProgressSection() {
  const totalSolved = topics.reduce((sum, t) => sum + t.solved, 0);
  const totalProblems = topics.reduce((sum, t) => sum + t.total, 0);
  return <Card className="border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between text-lg">
          <span className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Topic Progress
          </span>
          <span className="text-sm font-normal text-muted-foreground">
            {totalSolved}/{totalProblems} total
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topics.map((topic) => {
    const percentage = Math.round(topic.solved / topic.total * 100);
    return <div
      key={topic.name}
      className="group cursor-pointer rounded-lg p-2 -mx-2 transition-all duration-300 hover:bg-primary/5"
    >
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium group-hover:text-primary transition-colors">{topic.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">
                      {topic.solved}/{topic.total}
                    </span>
                    {topic.trend === "up" && <span className="flex items-center text-xs text-green-500">
                        <ChevronUp className="h-3 w-3" />
                        {topic.change}
                      </span>}
                    {topic.trend === "down" && <span className="flex items-center text-xs text-red-500">
                        <ChevronDown className="h-3 w-3" />
                        {topic.change}
                      </span>}
                  </div>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-secondary">
                  <div
      className={`h-full rounded-full ${topic.color} transition-all duration-500 group-hover:shadow-lg`}
      style={{ width: `${percentage}%` }}
    />
                  {
      /* Animated shine effect on hover */
    }
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </div>
                <p className="mt-1 text-xs text-muted-foreground text-right">{percentage}% complete</p>
              </div>;
  })}
        </div>

        <Button
    variant="outline"
    className="w-full mt-4 group hover:border-primary hover:bg-primary/5 bg-transparent"
    asChild
  >
          <Link to="/dsa">
            Practice More
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardContent>
    </Card>;
}
