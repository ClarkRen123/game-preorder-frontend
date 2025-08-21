import { usePreorders } from "./usePreorders";
import { useGamesQuery } from "@/features/games/useGamesQuery";

export default function MyPreordersPage() {
    const { data: ids } = usePreorders();
    const { data: all } = useGamesQuery("");
    const games = (all || []).filter(g => ids?.includes(g.id));

    return (
        <div className="container mt-4">
            <h3>My Pre-orders</h3>
            {!games.length ? (
                <p className="text-muted">You haven’t pre-ordered any games yet.</p>
            ) : (
                <ul className="list-group">
                    {games.map(g => (
                        <li key={g.id} className="list-group-item d-flex justify-content-between align-items-center">
                            <span>{g.title}</span>
                            <small className="text-muted">{new Date(g.releaseDateUtc).toLocaleString()}</small>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

