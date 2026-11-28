import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import EmptyRequest from "./EmptyRequest.jsx";

export default function BookDetailPage() {
  const { id } = useParams();
  const [status, setStatus] = useState("loading");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadBooks() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`);
        if (!response.ok) {
          throw new Error("Could not fetch data for that resource")
        }
        const data = await response.json();
        setBooks(data);
        setStatus("success");
        setError(null);
      } catch (err) {
        setError("We couldn't load the books. Check your connection and try again.");
        setStatus("error");
      }
    }
    loadBooks();
  }, [id]);

  const book = books.find((b) => b.id === id);

  return (
    <main>
      <h1>Book details</h1>

      {status === "loading" && <p role="status">Loading book...</p>}

      {status === "error" && <p role="alert">{error}</p>}

      {status === "success" && books.length === 0 && (
      <EmptyRequest message="no books in list"/>
      )}

      {status === "success" && books.length > 0 && !book &&(
        <section>
          <h2>Book not found</h2>
            <p>We couldn't find a book with the id "{id}".</p>
          <Link to="/books">Back to all books</Link>
        </section>
      )}

      {status === "success" && book && (
        <article className="book-detail">
          <h2>{book.title}</h2>
          <p>By {book.creator}</p>
          <p>Category: {book.category}</p>
          <p>Length: {book.minutes} minutes</p>
          <p>{book.description}</p>
          <Link to="/books">Back to all books</Link>
        </article>
      )}
    </main>
  );
}