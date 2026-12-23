import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container">
      <section className="not-found-card">
        <h1 className="page-title">Page Not Found</h1>
        <p>
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </section>
    </div>
  );
}
