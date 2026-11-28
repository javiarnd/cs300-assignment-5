import { Link } from "react-router";

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <h2>{book.title}</h2>
      <p>Author: {book.creator}</p>
      <Link to={`/books/${book.id}`}>Explore this book</Link>
    </article>
  );
}