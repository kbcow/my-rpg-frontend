"use client";

import { useEffect, useState } from "react";

type Task = { id: number; title: string; done: boolean };

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    fetch(`${base}/tasks`)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>불러오는 중...</p>;

  return (
    <main style={{ padding: 24 }}>
      <h1>My RPG Tasks</h1>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.title} {t.done ? "✅" : "⬜"}
          </li>
        ))}
      </ul>
    </main>
  );
}
