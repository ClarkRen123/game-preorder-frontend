import { useQuery } from "@tanstack/react-query";
import type { Game } from "./useGamesQuery";

async function fetchGame(id: string): Promise<Game | undefined> {
    const res = await fetch("/games.json", { cache: "no-store" });
    const data: Game[] = await res.json();
    return data.find(g => g.id === id);
}

export function useGame(id: string) {
    return useQuery({
        queryKey: ["game", id],
        queryFn: () => fetchGame(id),
    });
}
