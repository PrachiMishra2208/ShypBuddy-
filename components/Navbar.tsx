import { Button } from "@/components/ui/button";

export default function Navbar() {
    return (
        <header className="h-16 bg-[#020617] border-b border-white/10 flex items-center justify-between px-6">
            <p className="text-white/70 text-sm">Welcome back</p>

            <div className="flex items-center gap-3">
                <Button variant="outline">Recharge</Button>
                <Button>Create Order</Button>
            </div>
        </header>
    );
}
