import type{ Game } from "@/features/games/useGamesQuery";

export default function GameCard({ game }: { game: Game }) {
    return (
        <div className="card h-100">
            {game.coverUrl && <img src={game.coverUrl} className="card-img-top" alt={game.title} />}
            <div className="card-body">
                <h5 className="card-title">{game.title}</h5>
                <p className="card-text small mb-1">{game.platforms.join(" · ")}</p>
                <p className="card-text">
                    <small className="text-muted">
                        Releases: {new Date(game.releaseDateUtc).toLocaleString()}
                    </small>
                </p>
            </div>
        </div>
    );
}
