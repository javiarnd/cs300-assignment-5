import { useSearchParams } from "react-router";

export default function SearchResultPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  return (
    <main>
      <h1>Search results</h1>
      <p>Searching for: {q}</p>
    </main>
  );
}