import { useQuery } from "@tanstack/react-query";

export type Game = {
    id: string;
    title: string;
    coverUrl?: string;
    platforms: string[];
    releaseDateUtc: string;
};

async function fetchGames(q: string): Promise<Game[]> {
    const res = await fetch("/games.json", { cache: "no-store" });
    const data: Game[] = await res.json();
    const query = q.trim().toLowerCase();
    if (!query) return data;
    return data.filter(g =>
        g.title.toLowerCase().includes(query) ||
        g.platforms.join(" ").toLowerCase().includes(query)
    );
}

export function useGamesQuery(q: string) {
    return useQuery({
        queryKey: ["games", { q }],
        queryFn: () => fetchGames(q),
    });
}
