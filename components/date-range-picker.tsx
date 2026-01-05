"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

export function DateRangePicker({
    value,
    onChange,
}: {
    value?: DateRange;
    onChange: (range?: DateRange) => void;
}) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className={cn(
                        "w-full h-11 justify-start bg-[#0F172A] border border-white/10 text-white",
                        !value && "text-slate-400"
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {value?.from ? (
                        value.to ? (
                            <>
                                {format(value.from, "MM/dd/yyyy")} -{" "}
                                {format(value.to, "MM/dd/yyyy")}
                            </>
                        ) : (
                            format(value.from, "MM/dd/yyyy")
                        )
                    ) : (
                        "mm/dd/yyyy - mm/dd/yyyy"
                    )}
                </Button>
            </PopoverTrigger>

            <PopoverContent
                align="start"
                className="w-auto p-0 bg-[#020617] border border-white/10"
            >
                <Calendar
                    mode="range"
                    selected={value}
                    onSelect={onChange}
                    numberOfMonths={2}     // 🔥 KEY LINE
                    pagedNavigation        // 🔥 MATCHES REFERENCE
                    className="text-white"
                />
            </PopoverContent>
        </Popover>
    );
}
