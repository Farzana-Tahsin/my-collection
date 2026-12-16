import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <section className="panel">
      <h1>Welcome to My Collection</h1>
      <p>
        I currently have <strong>{items.length}</strong> anime titles saved in
        this collection.
      </p>
      <Link className="btn-link" to="/items">
        Browse all items
      </Link>
    </section>
  );
}
