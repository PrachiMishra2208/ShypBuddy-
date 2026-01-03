export function successResponse({
    statusCode = 200,
    message,
    data = null,
}: {
    statusCode?: number;
    message: string;
    data?: any;
}) {
    return Response.json(
        {
            statusCode,
            success: true,
            message,
            data,
            error: null,
        },
        { status: statusCode }
    );
}

export function errorResponse({
    statusCode = 500,
    message = "Something went wrong",
}: {
    statusCode?: number;
    message?: string;
}) {
    return new Response(
        JSON.stringify({ message }),
        {
            status: statusCode,
            headers: { "Content-Type": "application/json" },
        }
    );
}
