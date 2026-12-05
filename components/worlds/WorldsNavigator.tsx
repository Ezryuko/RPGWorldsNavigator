"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button"
import { db } from "@/src/prisma/db";
import WorldCard from "./WorldCard";
import { ThemeToggle } from "../ui/ThemeToggle";
import LanguagePicker from "../ui/LanguagePicker";
import { useState } from "react";
import { AuthDialog } from "../ui/AuthDialog";
import { authClient } from "@/src/lib/auth-client";

type World = Awaited<ReturnType<typeof db.orm.public.World.all>>[number];

type WorldsNavigatorProps = {
    worlds: World[];
}

export default function WorldsNavigator({worlds} : WorldsNavigatorProps){
    const [authOpen, setAuthOpen] = useState(false);
    const { data: session, isPending } = authClient.useSession();

    return (
        <div>
            <div className="flex justify-end items-center gap-3 px-6 py-4">
                <ThemeToggle/>

                <LanguagePicker/>

                {isPending ? (
                        <Button disabled>
                            Loading...
                        </Button>
                    ) : session ? (
                        <div className="flex items-center gap-3">
                            <span>
                                Welcome, {session.user.name}
                            </span>

                            <Button
                                variant="outline"
                                onClick={() => authClient.signOut()}
                            >
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <Button onClick={() => setAuthOpen(true)}>
                            Login
                        </Button>
                    )}

                <AuthDialog
                    open={authOpen}
                    onOpenChange={setAuthOpen}
                />
            </div>

            <div className="flex flex-col items-center px-6 py-10">
                <div className="flex flex-col items-center gap-2">
                    <h1 className="text-4xl font-bold tracking-tight">
                        RPG Worlds Navigator
                    </h1>

                    <p className="text-lg text-gray-500">
                        Enter your world
                    </p>
                </div>

                <div className="mt-10 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                    {
                        worlds.map((world) => (
                            <WorldCard key={world.id} world={world}></WorldCard>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}