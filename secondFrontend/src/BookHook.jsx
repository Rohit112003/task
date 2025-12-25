import { useContext } from "react";
import { BookContextFirst } from "./BookContext";
import { useLogHook } from "./LogsWorking";

export const useBookHook = () => {
  const { books, setBooks } = useContext(BookContextFirst);
  const { addLog } = useLogHook();

  const addBook = (book) => {
    setBooks((prev) => [...prev, book]);

    addLog("ADD_BOOK", book);
  };

  const removeBook = (author) => {
    setBooks((prev) => prev.filter((b) => b.author !== author));

    addLog("REMOVE_BOOK", { author });
  };

  return { books, addBook, removeBook };
};
