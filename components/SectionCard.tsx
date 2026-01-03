export default function SectionCard({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-xl border bg-card p-6 shadow">
            <h2 className="text-lg font-semibold mb-4">
                {title}
            </h2>
            {children}
        </div>
    );
}
