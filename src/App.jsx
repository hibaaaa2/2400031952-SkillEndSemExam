import React from "react";
import PaginatedStudents from "./PaginatedStudents";

const students = Array.from({ length: 95 }, (_, i) => ({
  name: `Student ${i + 1}`
}));

export default function App() {
  return <PaginatedStudents students={students} />;
}
