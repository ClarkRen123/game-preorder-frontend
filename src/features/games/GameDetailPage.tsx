import { useParams } from "react-router-dom";
import { useGame } from "./useGame";
import { usePreorders, useTogglePreorder } from "@/features/preorders/usePreorders";
import Countdown from "@/components/countdown";

export default function GameDetailPage() {
    const { id = "" } = useParams();
    const { data: game } = useGame(id);
    const { data: pre } = usePreorders();
    const mut = useTogglePreorder();

    if (!game) return <div className="container mt-4">Loading…</div>;
    const isPre = pre?.includes(game.id);

    return (
        <div className="container mt-4">
            <h2 className="mb-3">{game.title}</h2>
            <p className="text-muted">{game.platforms.join(" · ")}</p>
            <p><Countdown releaseAtUtc={game.releaseDateUtc} /></p>
            <button
                className={`btn ${isPre ? "btn-outline-danger" : "btn-primary"}`}
                onClick={() => mut.mutate(game.id)}
            >
                {isPre ? "Remove pre-order" : "Pre-order"}
            </button>
        </div>
    );
}
