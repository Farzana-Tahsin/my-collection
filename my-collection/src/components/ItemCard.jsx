import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <article className="card">
      <p className="badge">{item.category}</p>
      <h2>{item.name}</h2>
      <p className="meta">Episodes: {item.episodes}</p>
      <p className="meta">Rating: {item.rating} / 10</p>
      <Link className="btn-link" to={`/items/${item.id}`}>
        View details
      </Link>
    </article>
  );
}
