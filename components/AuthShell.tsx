import Image from "next/image";

export default function AuthShell({
    title,
    subtitle,
    children,
}: {
    title: string;
    subtitle: string;
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="w-full max-w-md rounded-xl border bg-card p-8 space-y-6 shadow-lg">

                {/* Logo + subtitle */}
                <div className="flex flex-col items-center gap-2">
                    <Image
                        src="/logo/shypbuddy-logo.png"
                        alt="ShypBUDDY"
                        width={140}
                        height={40}
                        priority
                    />
                    <p className="text-sm text-muted-foreground">
                        {subtitle}
                    </p>
                </div>

                {/* Page title */}
                <h1 className="text-xl font-semibold text-center">
                    {title}
                </h1>

                {/* Auth form */}
                {children}
            </div>
        </div>
    );
}
