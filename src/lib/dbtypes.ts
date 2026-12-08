import type { db } from "@/src/prisma/db";

export type World = Awaited<ReturnType<typeof db.orm.public.World.all>>[number];