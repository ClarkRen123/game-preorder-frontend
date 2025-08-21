import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const LS_PREORDERS = "preorders";

function getPreorders(): string[] {
    try { return JSON.parse(localStorage.getItem(LS_PREORDERS) || "[]"); }
    catch { return []; }
}

function setPreorders(ids: string[]) {
    localStorage.setItem(LS_PREORDERS, JSON.stringify(ids));
}

export function usePreorders() {
    return useQuery({
        queryKey: ["preorders"],
        queryFn: async () => getPreorders(),
    });
}

export function useTogglePreorder() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (gameId: string) => {
            const ids = getPreorders();
            const idx = ids.indexOf(gameId);
            let isPreordered: boolean;
            if (idx === -1) { ids.push(gameId); isPreordered = true; }
            else { ids.splice(idx, 1); isPreordered = false; }
            setPreorders(ids);
            return { isPreordered };
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["preorders"] });
        }
    });
}
