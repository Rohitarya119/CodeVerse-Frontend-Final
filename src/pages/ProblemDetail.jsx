"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/ui/resizable";
import {
    ArrowLeft,
    Play,
    CheckCircle2,
    RotateCcw,
    Settings,
    Code2,
    Zap,
    MessageSquare,
    ThumbsUp,
    ThumbsDown,
    Send,
    Sparkles,
    Bot,
    Lightbulb,
    AlertTriangle,
    Check
} from "lucide-react";

// Mock data
const problems = [
    {
        id: 1,
        title: "Two Sum",
        difficulty: "Easy",
        acceptance: "49.2%",
        tags: ["Two Pointers", "Hash Map"],
        description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
        examples: [
            {
                input: "nums = [2,7,11,15], target = 9",
                output: "[0,1]",
                explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
            },
            {
                input: "nums = [3,2,4], target = 6",
                output: "[1,2]"
            }
        ],
        constraints: [
            "2 <= nums.length <= 10^4",
            "-10^9 <= nums[i] <= 10^9",
            "-10^9 <= target <= 10^9",
            "Only one valid answer exists."
        ],
        starterCode: "def twoSum(nums, target):\n    \"\"\"\n    :type nums: List[int]\n    :type target: int\n    :rtype: List[int]\n    \"\"\"\n    # Write your solution here\n    pass"
    }
];

export default function ProblemDetail() {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const mode = searchParams.get("mode");
    const [problem, setProblem] = useState(null);
    const [code, setCode] = useState("");
    const [output, setOutput] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const [activeTab, setActiveTab] = useState("description");
    const [chatMessages, setChatMessages] = useState([
        { role: "ai", content: "Hi! I'm your AI coding assistant. I'll help you understand the problem and guide you through the solution. What would you like to know?" }
    ]);
    const [chatInput, setChatInput] = useState("");
    const scrollAreaRef = useRef(null);

    useEffect(() => {
        const foundProblem = problems.find(p => p.id === parseInt(id)) || problems[0];
        setProblem(foundProblem);
        setCode(foundProblem.starterCode);
    }, [id]);

    const handleRun = () => {
        setIsRunning(true);
        setTimeout(() => {
            setIsRunning(false);
            setOutput({
                status: "Accepted",
                runtime: "32ms",
                memory: "14.2MB",
                details: "All test cases passed!"
            });
        }, 1500);
    };

    const handleSendMessage = () => {
        if (!chatInput.trim()) return;
        const newMessages = [...chatMessages, { role: "user", content: chatInput }];
        setChatMessages(newMessages);
        setChatInput("");

        // Simulate AI response
        setTimeout(() => {
            setChatMessages([...newMessages, { role: "ai", content: "That's a great question! Try using a hash map to store the complements of the numbers you've seen so far. This allows you to find the solution in a single pass." }]);
        }, 1000);
    };

    const handleQuickAction = (action) => {
        const prompts = {
            hint: "Can you give me a hint without solving it?",
            approach: "Check my approach: I'm thinking of using a nested loop.",
            wrong: "What's wrong with my code?"
        };
        const message = prompts[action];
        const newMessages = [...chatMessages, { role: "user", content: message }];
        setChatMessages(newMessages);

        setTimeout(() => {
            let response = "";
            if (action === "hint") response = "Consider using a Hash Map to store elements as you iterate. What value would you look for in the map for each element?";
            if (action === "approach") response = "A nested loop would work (O(n²)), but we can do better! Can we trade some space for time to achieve O(n)?";
            if (action === "wrong") response = "I see a potential issue with the return statement. Make sure you're returning the indices, not the values.";
            setChatMessages([...newMessages, { role: "ai", content: response }]);
        }, 1000);
    };

    if (!problem) return null;

    return (
        <div className="h-[calc(100vh-4rem)] bg-background flex flex-col overflow-hidden">
            {/* Header */}
            <header className="h-14 border-b border-border flex items-center justify-between px-4 bg-card flex-shrink-0">
                <div className="flex items-center gap-4">
                    <Link to="/dsa" className="text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors">
                        <ArrowLeft className="h-4 w-4" /> Back
                    </Link>
                    {mode === 'ai' && (
                        <Badge variant="secondary" className="bg-purple-500/10 text-purple-400 border-purple-500/20 gap-1.5 px-3 py-1">
                            <Sparkles className="h-3 w-3" /> AI Mode
                        </Badge>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        <ThumbsUp className="h-4 w-4 mr-2" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        <ThumbsDown className="h-4 w-4 mr-2" />
                    </Button>
                    {mode === 'ai' && (
                        <Button variant="outline" size="sm" className="gap-2 border-purple-500/20 hover:bg-purple-500/10 text-purple-400">
                            <Zap className="h-4 w-4" /> Hide AI
                        </Button>
                    )}
                </div>
            </header>

            {/* Main Content Resizable Panels */}
            <div className="flex-1 overflow-hidden">
                <ResizablePanelGroup direction="horizontal" className="h-full">
                    {/* Left Panel: Problem Description */}
                    <ResizablePanel defaultSize={30} minSize={20} className="bg-card/50 backdrop-blur-sm">
                        <div className="h-full flex flex-col">
                            <div className="p-4 border-b border-border">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h1 className="text-2xl font-bold mb-2">{problem.id}. {problem.title}</h1>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge className="bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20">
                                                {problem.difficulty}
                                            </Badge>
                                            <span className="text-xs text-muted-foreground">Acceptance: {problem.acceptance}</span>
                                        </div>
                                    </div>
                                </div>
                                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                                    <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none h-auto p-0">
                                        {["Description", "Hints", "Approaches", "Solutions"].map((tab) => (
                                            <TabsTrigger
                                                key={tab}
                                                value={tab.toLowerCase()}
                                                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
                                            >
                                                {tab}
                                            </TabsTrigger>
                                        ))}
                                    </TabsList>
                                </Tabs>
                            </div>
                            <ScrollArea className="flex-1 p-4">
                                <div className="prose prose-invert prose-sm max-w-none">
                                    <p className="whitespace-pre-wrap leading-relaxed text-muted-foreground">
                                        {problem.description}
                                    </p>
                                    <h3 className="text-foreground font-semibold mt-6 mb-3">Examples:</h3>
                                    <div className="space-y-4">
                                        {problem.examples.map((ex, i) => (
                                            <div key={i} className="bg-secondary/30 rounded-lg p-4 font-mono text-sm">
                                                <div className="mb-2"><span className="text-muted-foreground">Input:</span> {ex.input}</div>
                                                <div className="mb-2"><span className="text-muted-foreground">Output:</span> {ex.output}</div>
                                                {ex.explanation && <div><span className="text-muted-foreground">Explanation:</span> {ex.explanation}</div>}
                                            </div>
                                        ))}
                                    </div>
                                    <h3 className="text-foreground font-semibold mt-6 mb-3">Constraints:</h3>
                                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                        {problem.constraints.map((c, i) => <li key={i}>{c}</li>)}
                                    </ul>
                                </div>
                            </ScrollArea>
                        </div>
                    </ResizablePanel>

                    <ResizableHandle />

                    {/* Middle Panel: Code Editor */}
                    <ResizablePanel defaultSize={45} minSize={30} className="bg-card/50 backdrop-blur-sm">
                        <div className="h-full flex flex-col">
                            <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-secondary/20">
                                <Select defaultValue="python">
                                    <SelectTrigger className="w-[120px] h-8 bg-transparent border-none focus:ring-0">
                                        <SelectValue placeholder="Language" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="python">Python</SelectItem>
                                        <SelectItem value="javascript">JavaScript</SelectItem>
                                        <SelectItem value="java">Java</SelectItem>
                                        <SelectItem value="cpp">C++</SelectItem>
                                    </SelectContent>
                                </Select>
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="sm" onClick={() => setCode(problem.starterCode)} className="h-8 text-muted-foreground hover:text-foreground">
                                        <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Reset
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                        <Settings className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                            <div className="flex-1 relative bg-[#1e1e1e]">
                                <textarea
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    className="w-full h-full bg-transparent text-gray-300 font-mono p-4 resize-none focus:outline-none text-sm leading-6"
                                    spellCheck="false"
                                />
                            </div>
                            <div className="border-t border-border bg-card p-4">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center">
                                            <Code2 className="h-4 w-4 text-green-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Code Quality Score</p>
                                            <p className="text-sm font-bold text-green-500">80%</p>
                                        </div>
                                    </div>
                                    {output && output.status === "Accepted" && (
                                        <Badge variant="outline" className="border-green-500/50 text-green-500 bg-green-500/10">
                                            <Check className="h-3 w-3 mr-1" /> All Passed
                                        </Badge>
                                    )}
                                </div>
                                <div className="flex gap-3">
                                    <Button
                                        variant="secondary"
                                        className="flex-1"
                                        onClick={handleRun}
                                        disabled={isRunning}
                                    >
                                        <Play className="h-4 w-4 mr-2 fill-current" /> {isRunning ? "Running..." : "Run"}
                                    </Button>
                                    <Button
                                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                        onClick={handleRun}
                                        disabled={isRunning}
                                    >
                                        Submit
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </ResizablePanel>

                    {mode === 'ai' && (
                        <>
                            <ResizableHandle />
                            {/* Right Panel: AI Assistant */}
                            <ResizablePanel defaultSize={25} minSize={20} className="bg-card/50 backdrop-blur-sm">
                                <div className="h-full flex flex-col">
                                    <div className="py-3 px-4 border-b border-border bg-purple-500/5">
                                        <div className="flex items-center gap-2">
                                            <div className="p-1.5 rounded-lg bg-purple-500/20">
                                                <Bot className="h-5 w-5 text-purple-400" />
                                            </div>
                                            <h2 className="text-base font-semibold">AI Assistant</h2>
                                        </div>
                                    </div>
                                    <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                                        <div className="space-y-4">
                                            {chatMessages.map((msg, idx) => (
                                                <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                                    <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'ai' ? 'bg-purple-500/20 text-purple-400' : 'bg-primary/20 text-primary'}`}>
                                                        {msg.role === 'ai' ? <Sparkles className="h-4 w-4" /> : <div className="text-xs font-bold">You</div>}
                                                    </div>
                                                    <div className={`rounded-2xl px-4 py-2.5 text-sm max-w-[85%] ${msg.role === 'ai'
                                                        ? 'bg-secondary text-foreground rounded-tl-none'
                                                        : 'bg-primary text-primary-foreground rounded-tr-none'
                                                        }`}>
                                                        {msg.content}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </ScrollArea>
                                    <div className="p-4 border-t border-border space-y-4 bg-card">
                                        <div className="flex flex-col gap-2">
                                            <Button variant="outline" size="sm" className="justify-start h-auto py-2 px-3 text-xs border-dashed border-border hover:border-purple-500/50 hover:bg-purple-500/5 hover:text-purple-400 transition-colors" onClick={() => handleQuickAction('hint')}>
                                                <Lightbulb className="h-3 w-3 mr-2" /> Give me a hint
                                            </Button>
                                            <Button variant="outline" size="sm" className="justify-start h-auto py-2 px-3 text-xs border-dashed border-border hover:border-blue-500/50 hover:bg-blue-500/5 hover:text-blue-400 transition-colors" onClick={() => handleQuickAction('approach')}>
                                                <Zap className="h-3 w-3 mr-2" /> Check my approach
                                            </Button>
                                            <Button variant="outline" size="sm" className="justify-start h-auto py-2 px-3 text-xs border-dashed border-border hover:border-red-500/50 hover:bg-red-500/5 hover:text-red-400 transition-colors" onClick={() => handleQuickAction('wrong')}>
                                                <AlertTriangle className="h-3 w-3 mr-2" /> What's wrong?
                                            </Button>
                                        </div>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="Ask anything..."
                                                className="w-full bg-secondary/50 border border-border rounded-full pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all"
                                                value={chatInput}
                                                onChange={(e) => setChatInput(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                            />
                                            <Button
                                                size="icon"
                                                className="absolute right-1 top-1 h-7 w-7 rounded-full bg-purple-600 hover:bg-purple-700 text-white"
                                                onClick={handleSendMessage}
                                            >
                                                <Send className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </ResizablePanel>
                        </>
                    )}
                </ResizablePanelGroup>
            </div>
        </div>
    );
}
