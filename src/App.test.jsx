import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, expect, test, vi } from "vitest";
import App from "./App.jsx";

const books = [
  { id: "books-01", title: "Robot Garden", creator: "Mina Reed", category: "Science fiction", minutes: 240, description: "A test book." },
  { id: "books-02", title: "River Sketches", creator: "Leo Park", category: "Art", minutes: 180, description: "Another test book." },
];

afterEach(() => vi.unstubAllGlobals());

test("shows the not-found page for an unknown path", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => books })));
  render(<MemoryRouter initialEntries={["/unknown"]}><App /></MemoryRouter>);
  expect(await screen.findByRole("heading", { name: "Page Not Found" })).toBeInTheDocument();
});

test("shows the book that matches the id in the URL", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => books })));
  render(
    <MemoryRouter initialEntries={["/books/books-02"]}>
      <App />
    </MemoryRouter>
  );
  expect(await screen.findByRole("heading", { name: "River Sketches" })).toBeInTheDocument();
});

test("shows an error, then loads the books after Retry", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce({ ok: false })
      .mockResolvedValue({ ok: true, json: async () => books })
  );
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={["/books"]}>
      <App />
    </MemoryRouter>
  );

  expect(await screen.findByRole("alert")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Retry" }));
  expect(await screen.findByRole("heading", { name: "Robot Garden" })).toBeInTheDocument();
});