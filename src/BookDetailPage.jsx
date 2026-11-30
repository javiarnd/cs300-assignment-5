import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router";
import EmptyRequest from "./EmptyRequest.jsx";
import { cleanBook } from "./cleanBook.js";

export default function BookDetailPage() {
  const { id } = useParams();
  const headingRef = useRef(null);
  const [status, setStatus] = useState("loading");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const book = books.find((b) => b.id === id);

  useEffect(() => {
    headingRef.current?.focus();
  }, [id]);

  useEffect(() => {
    document.title = book ? `${book.title} | Book Details` : "Book Details | Your Reading Library";
  }, [book]);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");

    async function loadBooks() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/incomplete.json`);
        if (!response.ok) {
          throw new Error("Could not fetch data for that resource");
        }
        const data = await response.json();
        if (ignore) return;
        const cleanedBooks = Array.isArray(data) ? data.map(cleanBook) : [];
        setBooks(cleanedBooks);
        setStatus("success");
        setError(null);
      } catch {
        if (ignore) return;
        setError("We couldn't load the books. Check your connection and try again.");
        setStatus("error");
      }
    }

    loadBooks();

    return () => {
      ignore = true;
    };
  }, [id, attempt]);

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>Book Details</h1>

      {status === "loading" && <p role="status">Loading book...</p>}

      {status === "error" && (
        <div role="alert" className="request-error">
          <p>{error}</p>
          <button type="button" onClick={() => setAttempt((prev) => prev + 1)}>
            Retry
          </button>
        </div>
      )}

      {status === "success" && books.length === 0 && (
      <EmptyRequest message="No books to show"/>
      )}

      {status === "success" && books.length > 0 && !book &&(
        <section className="book-not-found">
          <h2>Book not found</h2>
            <p>We couldn't find a book with the id "{id}".</p>
          <Link to="/books">Back to all books</Link>
        </section>
      )}

      {status === "success" && book && (
        <article className="book-detail">
          <h2>{book.title}</h2>
          <p>By: {book.creator}</p>
          <p>Category: {book.category}</p>
          <p>Length: {book.minutes} minutes</p>
          <p>{book.description}</p>
          <Link to="/books">Back to all books</Link>
        </article>
      )}
    </main>
  );
}