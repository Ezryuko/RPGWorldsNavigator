import Link from "next/link";
import { db } from "@/src/prisma/db";

type World = Awaited<ReturnType<typeof db.orm.public.World.all>>[number];

type WorldCardProps = {
    world: World;
}

export default function WorldCard({world}: WorldCardProps){
    return(
        <Link
            key = {world.id}
            href = {`/world/${world.id}`}
        >
            <div className="flex flex-col overflow-hidden rounded-xl border hover:border-blue-400 hover:shadow-[0_0_15px_rgba(96,165,250,0.35)]">
                <div className="relative aspect-video w-full bg-gray-800">
                    {world.image ? (
                        <img
                            src={world.image}
                            alt={world.name}
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    ) : (
                        <div className="absolute inset-0 flex h-full w-full items-center justify-center text-gray-400">
                            Image not available
                        </div>
                    )}
                </div>

                <div className="p-4">
                    <h2 className="font-semibold">{world.name}</h2>
                </div>
            </div>
        </Link>
    )
}