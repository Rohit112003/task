import React from 'react'
import { useBookHook } from './BookHook'
import { useLogHook } from './LogsWorking'
const BookComponent = () => {
  const { addBook, books, removeBook } = useBookHook();
  const { logs } = useLogHook();

  return (
    <div>
      <button
        onClick={() =>
          addBook({ title: "Clean Code", author: "Robert Martin" })
        }
      >
        Add Book
      </button>

      <h3>Books</h3>
      <ul>
        {books.length === 0 && <li>No books available</li>}
        {books.map((book) => (
          <li key={book.title}>
            {book.title} - {book.author}
            <button onClick={() => removeBook(book.author)}>Remove</button>
          </li>
        ))}
      </ul>

      <h3>Logs</h3>
      <ul>
        {logs.length === 0 && <li>No logs</li>}
        {logs.map((log, index) => (
          <li key={index}>
            {log.type} —{" "}
            {log.type === "ADD_BOOK"
              ? log.payload.title
              : log.payload.author}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookComponent;