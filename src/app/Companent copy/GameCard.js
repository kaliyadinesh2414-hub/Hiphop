import Link from "next/link";

export default function GameCard({ game }) {
  return (
    <Link href={`/games/${game.slug}`}>
      <div className="border p-4 rounded">
        <img src={game.image} alt={game.name} />
        <h2>{game.name}</h2>
        <p>{game.description}</p>
      </div>
    </Link>
  );
}