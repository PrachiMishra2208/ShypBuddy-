import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionCardProps = {
    title: string;
    className?: string;
    children: ReactNode;
};

export default function SectionCard({
    title,
    className,
    children,
}: SectionCardProps) {
    return (
        <div className={cn("rounded-xl p-6", className)}>
            <h2 className="mb-4 text-sm font-semibold text-white">
                {title}
            </h2>
            {children}
        </div>
    );
}
