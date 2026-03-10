import { Link, useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  return (
    <section className="not-found">
      <h1>404 — Page not found</h1>
      <p>
        We couldn’t find <strong>{location.pathname}</strong>. It might have been moved
        or removed.
      </p>
      <p>
        <Link to="/">Go back home</Link>
      </p>
    </section>
  );
};

export default NotFound;
