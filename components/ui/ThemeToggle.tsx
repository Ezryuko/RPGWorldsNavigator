"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/src/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export interface ThemeToggleProps{
    className?: string;
}

export default function ThemeToggle({className}: ThemeToggleProps) {
    const [mounted, setMounted] = useState(false);
    const { theme, resolvedTheme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    if(!mounted) {
        return null;
    }

    return (
        <div className={cn("flex w-fit items-center gap-1 rounded-full border bg-card px-2 py-1 shadow-sm", className)}>
            <span className="px-1 font-medium text-xs">CAMBIA STILE</span>

            <Button className={resolvedTheme === "light" ? "bg-primary text-primary-foreground" : ""} variant="ghost" size="icon" onClick={() => setTheme("light")}>
                <Sun />
            </Button>

            <Button className={resolvedTheme === "dark" ? "bg-primary text-primary-foreground" : ""} variant="ghost" size="icon" onClick={() => setTheme("dark")}>
                <Moon />
            </Button>
        </div>
    );
}