"use client";

import type { World } from "@/src/lib/dbtypes";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { NormalizeImageUrl } from "@/src/lib/ezryutils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
    InputGroup, 
    InputGroupInput, 
    InputGroupAddon, 
    InputGroupButton 
} from "@/components/ui/input-group";

import { useState } from "react";

type DialogWorldEditProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    world?: World
}

export default function DialogWorldEdit({open, onOpenChange, world}: DialogWorldEditProps){
    const isEditing = world !== undefined;

    const [worldName, setWorldName] = useState(world?.name ?? "");
    const [worldNameError, setWorldNameError] = useState("");

    const [worldImage, setWorldImage] = useState(world?.image ?? "");
    const [worldImageError, setWorldImageError] = useState("");

    const onWorldNameChange = (value: string) => {
        try 
        {
            setWorldName(value.trim());
            var error = ValidateWorldName(value);
            setWorldNameError(error);
        } catch (error) {
            setWorldNameError(error instanceof Error ? error.message : "Invalid image URL.");
        }
    }

    const onWorldImageChange = (value: string) => {
        try 
        {
            setWorldImage(value);
            value = ValidateWorldImage(value);
        } catch (error) {
            setWorldImageError(error instanceof Error ? error.message : "Invalid image URL.");
        }
    };

    const onNormalizeImageRequest = () => {
        const normalizedImage = NormalizeImageUrl(worldImage);
        setWorldImage(normalizedImage);
    }

    function handleCreate(){

    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{isEditing ? "Edit your world" : "Create a new world"}</DialogTitle>
                    <DialogDescription>
                        {isEditing ? "Change your world properties" : "Set your world starting properties and get ready for the building!"}
                    </DialogDescription>
                </DialogHeader>

                <div className="py-4">
                    <Input
                        placeholder="World name"
                        value={worldName}
                        onChange={(e) => onWorldNameChange(e.target.value)}
                    />

                    {worldNameError && (<p className="text-sm text-destructive">{worldNameError}</p>)}
                </div>
                
                <div className="py-4">
                    <InputGroup>
                        <InputGroupInput
                            value={worldImage}
                            placeholder="Paste image URL..."
                            onChange={(e) => onWorldImageChange(e.target.value)}
                        />

                        <InputGroupAddon align="inline-end">
                            <InputGroupButton
                                type="button"
                                variant="outline"
                                onClick={onNormalizeImageRequest}
                            >
                                Normalize
                            </InputGroupButton>
                        </InputGroupAddon>
                    </InputGroup>
                    
                    {worldImageError && (<p className="text-sm text-destructive">{worldNameError}</p>)}
                </div>

                {
                    worldImage && (
                        <img
                            src={worldImage}
                            alt="World image preview"
                            className="w-full aspect-video object-cover rounded-lg"
                        />
                    )
                }

                <DialogFooter>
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

function ValidateWorldName(worldName: string): string {
    var error = "";

    if(!worldName || !worldName.trim()){
        return "World name cannot be empty"
    }

    return error;
}

function ValidateWorldImage(worldImage: string): string {
    const error = "";
    
    return error;
}