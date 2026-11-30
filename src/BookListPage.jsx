import { useEffect, useRef, useState } from "react";
import BookList from "./BookList.jsx";
import EmptyRequest from "./EmptyRequest.jsx";
import { cleanBook } from "./cleanBook.js";


export default function BookListPage() {
  const headingRef = useRef(null);
  const [status, setStatus] = useState("loading");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    document.title = "All books | Your Reading Library";
  }, []);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");

    async function loadBooks() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`);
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
  }, [attempt]);

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>All Books</h1>
      {status === "loading" && <p role="status">Loading books...</p>}

      {status === "error" && (
        <div role="alert" className="request-error">
          <p>{error}</p>
          <button type="button" onClick={() => setAttempt((prev) => prev + 1)}>
            Retry
          </button>
        </div>
      )}

      {status === "success" && books.length === 0 && (
        <EmptyRequest message="No books to show."/>
      )}

      {status === "success" && books.length > 0 && (
        <BookList books={books} />
      )}
    </main>
  );
}