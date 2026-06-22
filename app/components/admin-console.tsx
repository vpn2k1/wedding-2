"use client";

import { useEffect, useState } from "react";

type Entry = {
  id: string;
  collection: string;
  title: string;
  slug: string;
  status: "Draft" | "Published";
};

const seedEntries: Entry[] = [
  { id: "1", collection: "Portfolio", title: "Capri Cliffside Welcome", slug: "capri-cliffside-welcome", status: "Published" },
  { id: "2", collection: "Blog", title: "Destination Wedding Intimacy", slug: "destination-wedding-intimate", status: "Published" },
  { id: "3", collection: "Service", title: "Wedding Planning", slug: "wedding-planning", status: "Published" },
];

export function AdminConsole() {
  const [entries, setEntries] = useState<Entry[]>(() => {
    if (typeof window === "undefined") return seedEntries;
    const stored = window.localStorage.getItem("maison-vow-cms-demo");
    return stored ? (JSON.parse(stored) as Entry[]) : seedEntries;
  });
  const [title, setTitle] = useState("");
  const [collection, setCollection] = useState("Portfolio");

  useEffect(() => {
    window.localStorage.setItem("maison-vow-cms-demo", JSON.stringify(entries));
  }, [entries]);

  function addEntry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    const slug = title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    setEntries((current) => [
      { id: crypto.randomUUID(), collection, title: title.trim(), slug, status: "Draft" },
      ...current,
    ]);
    setTitle("");
  }

  return (
    <div className="admin-console">
      <form className="admin-form" onSubmit={addEntry}>
        <label>
          <span>Collection</span>
          <select value={collection} onChange={(event) => setCollection(event.target.value)}>
            <option>Portfolio</option>
            <option>Blog</option>
            <option>Service</option>
            <option>Testimonial</option>
            <option>Press</option>
          </select>
        </label>
        <label>
          <span>Title</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <button className="button button-primary" type="submit">
          Add Draft
        </button>
      </form>

      <div className="admin-table" role="table" aria-label="CMS demo entries">
        {entries.map((entry) => (
          <div className="admin-row" key={entry.id} role="row">
            <span>{entry.collection}</span>
            <strong>{entry.title}</strong>
            <code>{entry.slug}</code>
            <button
              type="button"
              onClick={() =>
                setEntries((current) =>
                  current.map((item) =>
                    item.id === entry.id
                      ? { ...item, status: item.status === "Draft" ? "Published" : "Draft" }
                      : item,
                  ),
                )
              }
            >
              {entry.status}
            </button>
            <button type="button" onClick={() => setEntries((current) => current.filter((item) => item.id !== entry.id))}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
