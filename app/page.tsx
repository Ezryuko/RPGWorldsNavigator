import Link from "next/link";
import WorldsNavigator from "@/components/worlds/WorldsNavigator";
import { db } from "@/src/prisma/db";

export default async function Home() {
  const worlds = await db.orm.public.World.all();

  return (
    <div className="flex flex-col items-center px-6 py-10">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-4xl font-bold tracking-tight">
            RPG Worlds Navigator
        </h1>

        <p className="text-lg text-gray-500">
            Enter your world
        </p>
      </div>
      <WorldsNavigator worlds={worlds}></WorldsNavigator>
    </div>
  );
}
