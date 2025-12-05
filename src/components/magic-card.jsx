import { useState } from "react";
import { cn } from "@/lib/utils";

export function MagicCard({ children, className, ...props }) {
    const [isFlipped, setIsFlipped] = useState(false);
    const [rotate, setRotate] = useState({ x: 0, y: 0 });

    const handleClick = () => {
        setIsFlipped(!isFlipped);
    };

    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const box = card.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        const centerX = box.width / 2;
        const centerY = box.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        setRotate({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotate({ x: 0, y: 0 });
    };

    return (
        <div
            className={cn(
                "relative perspective-1000 group cursor-pointer",
                className
            )}
            onClick={handleClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            {...props}
        >
            <div
                className={cn(
                    "relative w-full h-full transition-all duration-200 ease-out transform-style-3d rounded-xl",
                    isFlipped ? "rotate-y-180" : ""
                )}
                style={{
                    transform: isFlipped
                        ? `rotateY(180deg)`
                        : `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1, 1, 1)`,
                }}
            >
                {/* Front */}
                <div className="relative w-full h-full backface-hidden bg-card rounded-xl overflow-hidden">
                    {children}
                </div>

                {/* Back */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-card rounded-xl overflow-hidden flex items-center justify-center border border-primary/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                    <div className="text-center p-6 transform rotate-y-180">
                        <h3 className="text-xl font-bold text-primary">CodeVerse</h3>
                        <p className="text-muted-foreground mt-2">Keep coding!</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
