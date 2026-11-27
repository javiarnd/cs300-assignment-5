import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>We couldn't find that page.</p>
      <Link to="/books">Back to all books</Link>
    </main>
  );
}