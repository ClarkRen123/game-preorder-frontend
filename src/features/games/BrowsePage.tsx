import { useState } from "react";
import { Link } from "react-router-dom";
import { useGamesQuery } from "./useGamesQuery";
import GameCard from "@/components/GameCard";

export default function BrowsePage() {
    const [q, setQ] = useState("");
    const { data, isLoading } = useGamesQuery(q);

    return (
        <div className="container mt-3">
            <div className="d-flex mb-3">
                <input
                    className="form-control me-2"
                    placeholder="Search upcoming games..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />
            </div>

            {isLoading ? <p>Loading…</p> : (
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {data?.map(g => (
                        <div className="col" key={g.id}>
                            <Link to={`/games/${g.id}`} className="text-decoration-none">
                                <GameCard game={g} />
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

