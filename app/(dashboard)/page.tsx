import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardHeader><CardTitle>Total Orders</CardTitle></CardHeader>
                    <CardContent className="text-2xl font-bold">0</CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Pending Shipments</CardTitle></CardHeader>
                    <CardContent className="text-2xl font-bold">0</CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Delivered</CardTitle></CardHeader>
                    <CardContent className="text-2xl font-bold">0</CardContent>
                </Card>
            </div>

            <Card>
                <CardContent className="flex items-center justify-between p-6">
                    <div>
                        <h2 className="font-semibold">Create a new order</h2>
                        <p className="text-sm text-muted-foreground">
                            Ship your products in a few clicks
                        </p>
                    </div>
                    <Button>Create Order</Button>
                </CardContent>
            </Card>
        </div>
    );
}
