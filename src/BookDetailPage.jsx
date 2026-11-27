import { useParams } from "react-router";

export default function BookDetailPage() {
  const { id } = useParams();
  return (
    <main>
      <h1>Book details</h1>
      <p>Showing book: {id}</p>
    </main>
  );
}