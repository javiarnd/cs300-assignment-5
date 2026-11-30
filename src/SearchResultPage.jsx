import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import BookList from "./BookList.jsx";
import EmptyRequest from "./EmptyRequest.jsx";
import SearchFilter from "./SearchFilter.jsx";
import { cleanBook } from "./cleanBook.js";

export default function SearchResultPage() {
  const headingRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [status, setStatus] = useState("loading");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const q = searchParams.get("q") ?? "";

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    document.title = q ? `Search: ${q} | Book Search` : "Search | Your Reading Library";
  }, [q]);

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

  const query = q.trim().toLowerCase();
  const matches = books.filter((book) => 
    (book.title || '').toLowerCase().includes(query) ||
    (book.creator || '').toLowerCase().includes(query)
  );

  function handleSubmit(event) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q").trim();
    setSearchParams(value ? { q: value } : {});
  }
  
  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>Search Results</h1>
      
      <SearchFilter key={q} q={q} handleSubmit={handleSubmit} />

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
        <EmptyRequest message="No books to show." />
      )}

      {status === "success" && books.length > 0 && matches.length === 0 && (
        <EmptyRequest message={`No books match "${q}".`} />
      )}

      {status === "success" && matches.length > 0 && (
        <BookList books={matches} />
      )}
    </main>
  );
}