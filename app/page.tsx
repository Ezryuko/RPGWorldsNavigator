import Link from "next/link";
import WorldsNavigator from "@/components/worlds/WorldsNavigator";
import { db } from "@/src/prisma/db";

export default async function Home() {
  const worlds = await db.orm.public.World.all();

  return (
    <WorldsNavigator worlds={worlds}></WorldsNavigator>
  );
}
