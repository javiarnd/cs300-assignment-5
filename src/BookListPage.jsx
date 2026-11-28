import { useEffect, useState } from "react";
import BookList from "./BookList.jsx";
import EmptyRequest from "./EmptyRequest.jsx";


export default function BookListPage() {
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
  }, []);

  return (
    <main>
      <h1>All books</h1>
      {status === "loading" && <p role="status">Loading books...</p>}

      {status === "error" && <p role="alert"> { error } </p>}

      {status === "success" && books.length === 0 && (
        <EmptyRequest/>
      )}

      {status === "success" && books.length > 0 && (
        <BookList books={books} />
      )}
    </main>
  );
}