import { useContext } from "react";
import { LogContext } from "./LogHook";

export const useLogHook = () => {
  const { logs, setLogs } = useContext(LogContext);

  const addLog = (type, payload) => {
    setLogs((prev) => [
      ...prev,
      {
        type,               
        payload,
      },
    ]);
  };

  return { logs, addLog };
};
