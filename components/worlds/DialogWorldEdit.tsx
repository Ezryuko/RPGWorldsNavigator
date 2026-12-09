"use client";

import { World } from "@/src/lib/dbtypes";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useState } from "react";

type DialogWorldEditProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    world?: World
}

export default function DialogWorldEdit({open, onOpenChange, world}: DialogWorldEditProps){
    const [worldName, setWorldName] = useState("");

    function handleCreate(){

    }

    return (
<       Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create a new world</DialogTitle>
                    <DialogDescription>
                        Give your world a name to start building your adventure.
                    </DialogDescription>
                </DialogHeader>

                <div className="py-4">
                    <Input
                        placeholder="World name"
                        value={worldName}
                        onChange={(e) => setWorldName(e.target.value)}
                    />
                </div>

                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={handleCreate}
                        disabled={!worldName.trim()}
                    >
                        Create
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}