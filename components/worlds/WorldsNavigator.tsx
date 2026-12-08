import { db } from "@/src/prisma/db";
import WorldCard from "./WorldCard";

type World = Awaited<ReturnType<typeof db.orm.public.World.all>>[number];

type WorldsNavigatorProps = {
    worlds: World[];
}

export default function WorldsNavigator({worlds} : WorldsNavigatorProps){

    return (
        <div className="mt-10 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {
                worlds.map((world) => (
                    <WorldCard key={world.id} world={world}></WorldCard>
                ))
            }
        </div>
    );
}