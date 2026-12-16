import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="panel">
      <h1>404 — Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="btn-link" to="/">
        Go back home
      </Link>
    </section>
  );
}
