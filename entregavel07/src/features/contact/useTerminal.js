import { useState } from "react";
import { executeCommand, terminalCommands } from "./terminalCommands";

/**
 * Gerencia o estado e os comandos do terminal.
 * @author Gabriel
 * @example useTerminal()
 */
export function useTerminal() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState([]);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(0);

  function runCommand(value = input) {
    const command = value.trim();

    if (!command) return;

    const response = executeCommand(command, history);

    setHistory((previous) => [...previous, command]);
    setHistoryIndex(history.length + 1);

    if (response.type === "clear") {
      setEntries([]);
    } else {
      setEntries((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          command,
          response,
        },
      ]);
    }

    setInput("");
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowUp") {
      event.preventDefault();

      const nextIndex = Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex] ?? "");
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      const nextIndex = Math.min(
        history.length,
        historyIndex + 1
      );

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex] ?? "");
    }

    if (event.key === "Tab" && input.trim()) {
      const matches = terminalCommands.filter((command) =>
        command.name.startsWith(input.toLowerCase())
      );

      if (matches.length === 1) {
        event.preventDefault();
        setInput(matches[0].name);
      }
    }
  }

  return {
    input,
    setInput,
    entries,
    runCommand,
    handleKeyDown,
  };
}
