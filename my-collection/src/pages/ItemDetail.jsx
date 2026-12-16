import { useParams, useNavigate } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = items.find((entry) => entry.id === Number(id));

  if (!item) {
    return (
      <section className="panel">
        <h1>Item Not Found</h1>
        <p>No item exists with ID &ldquo;{id}&rdquo;.</p>
        <button
          type="button"
          className="btn"
          onClick={() => navigate("/items")}
        >
          Back to list
        </button>
      </section>
    );
  }

  return (
    <section className="panel">
      <p className="badge">{item.category}</p>
      <h1>{item.name}</h1>
      <dl className="detail-list">
        <div>
          <dt>ID</dt>
          <dd>{item.id}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{item.category}</dd>
        </div>
        <div>
          <dt>Episodes</dt>
          <dd>{item.episodes}</dd>
        </div>
        <div>
          <dt>Rating</dt>
          <dd>{item.rating} / 10</dd>
        </div>
      </dl>
      <button
        type="button"
        className="btn"
        onClick={() => navigate("/items")}
      >
        Back to list
      </button>
    </section>
  );
}
