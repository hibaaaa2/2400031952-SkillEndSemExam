import React, { useState } from "react";

export default function PaginatedStudents(props) {
  const [page, setPage] = useState(0);
  const per = 10;
  const students = props?.students || [];
  const total = Math.ceil(students.length / per);
  const start = page * per;
  const pageStudents = students.slice(start, start + per);

  return (
    <div style={{ padding: 16, fontFamily: "sans-serif" }}>
      <h2>Paginated Students</h2>

      <ol start={start + 1}>
        {pageStudents.map((s, i) => (
          <li key={start + i}>
            {typeof s === "string" ? s : s.name}
          </li>
        ))}
      </ol>

      <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>
        Prev
      </button>

      <span style={{ margin: "0 10px" }}>Page {page + 1} / {total}</span>

      <button onClick={() => setPage(p => Math.min(total - 1, p + 1))} disabled={page >= total - 1}>
        Next
      </button>
    </div>
  );
}
