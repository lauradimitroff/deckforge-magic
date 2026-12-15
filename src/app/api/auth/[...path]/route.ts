import { auth } from "@/lib/auth/server";

const handler = auth.handler();

export const { GET, PUT, PATCH, DELETE } = handler;

/** Pas de création de compte : on refuse l'inscription même appelée directement. */
export async function POST(request: Request, ctx: { params: Promise<{ path: string[] }> }) {
  if (new URL(request.url).pathname.includes("/sign-up"))
    return Response.json({ message: "Inscriptions fermées." }, { status: 403 });
  return handler.POST(request, ctx);
}
