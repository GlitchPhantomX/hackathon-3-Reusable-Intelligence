import { auth } from '@/lib/auth';

// Better Auth handler returns an object with methods
const handler = auth.handler;

export async function GET(request: Request) {
    return handler(request);
}

export async function POST(request: Request) {
    return handler(request);
}

export async function PUT(request: Request) {
    return handler(request);
}

export async function DELETE(request: Request) {
    return handler(request);
}