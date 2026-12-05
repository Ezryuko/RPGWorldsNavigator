import Link from "next/link";
import { db } from "@/src/prisma/db";

type WorldPageProps = {
  params: Promise<{
    id: string;
  }>;
}

export default async function WorldPage({ params }: WorldPageProps) {
  const worldId = await params;

  const currWorld = await db.orm.public.World.first({
    id: Number(worldId.id)
  });

  if (!currWorld) {
    return <h1>World not found</h1>;
  }

  return (
    <main className="flex flex-col items-center px-6 py-10">
      <h1 className="text-center">Welcome to {currWorld?.name}</h1>
    </main>
  );
}
