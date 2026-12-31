"use client"

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import ReactCountryFlag from "react-country-flag";

export default function LanguagePicker(){
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <ReactCountryFlag
                    countryCode="GB"
                    svg
                    style={{width: "1.5em", height: "1.5em"}}
                />
            </DropdownMenuTrigger>

            <DropdownMenuContent>
                <DropdownMenuItem>
                    <ReactCountryFlag
                        countryCode="GB"
                        svg
                        style={{width: "1.5em", height: "1.5em"}}
                    />
                </DropdownMenuItem>

                <DropdownMenuItem>
                    <ReactCountryFlag
                        countryCode="IT"
                        svg
                        style={{width: "1.5em", height: "1.5em"}}
                    />
                </DropdownMenuItem>
                
                <DropdownMenuItem>
                    <ReactCountryFlag
                        countryCode="ES"
                        svg
                        style={{width: "1.5em", height: "1.5em"}}
                    />
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}