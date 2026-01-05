"use client";

import { ReactNode, useEffect, useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { DateRange } from "react-day-picker";
import { DateRangePicker } from "@/components/date-range-picker";

/* =====================
   TYPES
===================== */
type OrderFilters = {
    sort?: "latest" | "oldest";
    sku?: string;
    hsn?: string;
    tag?: string;
    fromDate?: string;
    toDate?: string;
};

/* =====================
   COMPONENT
===================== */
export default function FiltersDrawer({
    children,
    onApply,
}: {
    children: ReactNode;
    onApply: (filters: OrderFilters) => void;
}) {
    /* ---------- STATE ---------- */
    const [sort, setSort] = useState<"latest" | "oldest">("latest");
    const [sku, setSku] = useState("");
    const [hsn, setHsn] = useState("");
    const [tag, setTag] = useState<string>(""); // 👈 empty string, NOT undefined
    const [tags, setTags] = useState<string[]>([]);
    const [dateRange, setDateRange] = useState<DateRange | undefined>();

    /* ---------- FETCH PICKUP TAGS ---------- */
    useEffect(() => {
        fetch("/api/pickup-address")
            .then((res) => res.json())
            .then((res) => {
                const tagsFromApi: string[] = (res?.data ?? [])
                    .map((a: any) => a.tag)
                    .filter(
                        (t: unknown): t is string =>
                            typeof t === "string" && t.trim().length > 0
                    );

                const uniqueTags = Array.from(new Set(tagsFromApi));
                setTags(uniqueTags);
            })
            .catch(() => setTags([]));
    }, []);

    /* ---------- APPLY FILTERS ---------- */
    const applyFilters = () => {
        onApply({
            sort,
            sku: sku || undefined,
            hsn: hsn || undefined,
            tag: tag || undefined, // 👈 convert "" → undefined
            fromDate: dateRange?.from?.toISOString(),
            toDate: dateRange?.to?.toISOString(),
        });
    };

    /* ---------- CLEAR ALL FILTERS ---------- */
    const clearFilters = () => {
        setSort("latest");
        setSku("");
        setHsn("");
        setTag(""); // 👈 reset to empty string
        setDateRange(undefined);
        onApply({});
    };

    /* =====================
       UI
    ===================== */
    return (
        <Sheet>
            <SheetTrigger asChild>{children}</SheetTrigger>

            <SheetContent
                side="right"
                className="w-[360px] bg-[#0B1220] text-white"
            >
                <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                </SheetHeader>

                <div className="mt-6 space-y-4">

                    {/* SORT */}
                    <select
                        value={sort}
                        onChange={(e) =>
                            setSort(e.target.value as "latest" | "oldest")
                        }
                        className="h-11 w-full rounded-md bg-[#0F172A] border border-white/10 px-3"
                    >
                        <option value="latest">Latest first</option>
                        <option value="oldest">Oldest first</option>
                    </select>

                    {/* TAG (FROM PICKUP ADDRESSES) */}
                    <Select value={tag} onValueChange={setTag}>
                        <SelectTrigger className="h-11 w-full bg-[#0F172A] border border-white/10 text-white">
                            <SelectValue placeholder="Tag" />
                        </SelectTrigger>

                        <SelectContent className="bg-[#020617] border border-white/10 text-white">
                            {tags.length === 0 && (
                                <div className="px-3 py-2 text-sm text-slate-400">
                                    No tags found
                                </div>
                            )}

                            {tags.map((t) => (
                                <SelectItem key={t} value={t}>
                                    {t}
                                </SelectItem>
                            ))}

                            {/* CLEAR SELECTION (ACTION, NOT VALUE) */}
                            {tag && (
                                <div
                                    onClick={() => setTag("")}
                                    className="mt-1 cursor-pointer px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-md"
                                >
                                    Clear Selection
                                </div>
                            )}
                        </SelectContent>
                    </Select>

                    {/* SKU */}
                    <input
                        placeholder="SKU"
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                        className="h-11 w-full rounded-md bg-[#0F172A] border border-white/10 px-3"
                    />

                    {/* HSN */}
                    <input
                        placeholder="HSN"
                        value={hsn}
                        onChange={(e) => setHsn(e.target.value)}
                        className="h-11 w-full rounded-md bg-[#0F172A] border border-white/10 px-3"
                    />

                    {/* DATE RANGE */}
                    <DateRangePicker
                        value={dateRange}
                        onChange={setDateRange}
                    />

                    {/* ACTION BUTTONS */}
                    <div className="mt-6 space-y-3">
                        <Button
                            className="w-full bg-blue-500 hover:bg-blue-600"
                            onClick={applyFilters}
                        >
                            Apply Filters
                        </Button>

                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
