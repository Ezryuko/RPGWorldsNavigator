"use client";

import type { World } from "@/src/lib/dbtypes";
import { CirclePlus } from "lucide-react";
import { useState } from "react";
import WorldCard from "./WorldCard";
import DialogWorldEdit from "./DialogWorldEdit";

type WorldsNavigatorProps = {
    worlds: World[];
}

export default function WorldsNavigator({worlds} : WorldsNavigatorProps){
    const [editorOpen, setEditorOpen] = useState(false);

    return (
        <div className="mt-10 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            <div 
                className="flex flex-col overflow-hidden rounded-xl border hover:border-blue-400 hover:shadow-[0_0_15px_rgba(96,165,250,0.35)]"
                onClick={() => setEditorOpen(true)}
            >
                <div className="relative aspect-video w-full bg-gray-800">
                    <div className="absolute inset-0 flex h-full w-full items-center justify-center text-gray-400">
                        <CirclePlus />
                    </div>
                </div>

                <div className="p-4">
                    <h2 className="font-semibold">Build a new world</h2>
                </div>
            </div>

            {
                worlds.map((world) => (
                    <WorldCard key={world.id} world={world}></WorldCard>
                ))
            }

            <DialogWorldEdit
                open={editorOpen}
                onOpenChange={setEditorOpen}
            />
        </div>
    );
}