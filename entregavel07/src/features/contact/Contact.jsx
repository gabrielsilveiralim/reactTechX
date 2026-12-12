import { useEffect, useRef } from "react";
import { terminalCommands } from "./terminalCommands";
import { useTerminal } from "./useTerminal";

function CommandMenu({ onCommand }) {
  return (
    <div className="my-4 space-y-1">
      {terminalCommands.map((command) => (
        <button key={command.name} type="button"
          onClick={() => onCommand(command.name)}
          className="flex w-full items-start gap-4 rounded px-1 py-1 text-left transition-colors hover:bg-white/5">
          <span className="w-24 shrink-0 text-[#91c9a4]">
            {command.name}
          </span>

          <span className="text-white/45">
            {command.description}
          </span>
        </button>
      ))}
    </div>
  );
}

function TerminalResponse({ response, onCommand }) {
  if (response.type === "help") {
    return <CommandMenu onCommand={onCommand} />;
  }

  if (response.type === "links") {
    return (
      <div className="mt-2 space-y-2">
        {response.links.map((link) => (
          <a key={link.href} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined}
            className="block break-all text-[#c0c1ff] underline underline-offset-4 hover:text-white">
            {link.label} &#8599;
          </a>
        ))}
      </div>
    );
  }

  return (
    <p
      className={`mt-2 whitespace-pre-wrap ${
        response.type === "error"
          ? "text-red-400"
          : "text-white/60"
      }`}>
      {response.text}
    </p>
  );
}

/**
 * Terminal interativo de contato.
 * @author Gabriel
 * @example <Contact />
 */
export default function Contact() {
  const outputRef = useRef(null);

  const {
    input,
    setInput,
    entries,
    runCommand,
    handleKeyDown,
  } = useTerminal();

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop =
        outputRef.current.scrollHeight;
    }
  }, [entries]);

  function handleSubmit(event) {
    event.preventDefault();
    runCommand();
  }

  return (
    <div className="min-w-0 w-full overflow-hidden rounded-xl border border-white/10 bg-[#0c0c0c] font-mono">

      {/* Barra superior macOS */}
      <div className="relative flex h-12 items-center border-b border-white/10 bg-[#161616] px-4">
        <div className="flex gap-2" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>

        <span className="pointer-events-none absolute inset-x-0 text-center text-[11px] text-white/40">
          contact - zsh
        </span>
      </div>

      {/* Conteudo do terminal */}
      <div ref={outputRef} role="log" aria-label="Respostas do terminal"
        className="h-[340px] overflow-y-auto overscroll-contain p-4 text-[11px] leading-6 sm:h-[380px] sm:p-6 sm:text-xs">
        <p className="text-white/90">
          Gabriel Lima - Contact CLI
        </p>

        <p className="mt-2 text-white/45">
          Digite um comando ou selecione uma opcao.
        </p>

        <CommandMenu onCommand={runCommand} />

        {entries.map((entry) => (
          <div key={entry.id} className="mt-5">
            <p className="break-all text-[#91c9a4]">
              visitor ~ % {entry.command}
            </p>

            <TerminalResponse response={entry.response} onCommand={runCommand} />
          </div>
        ))}
      </div>

      {/* Entrada de comandos */}
      <form onSubmit={handleSubmit}
        className="flex min-h-14 items-center gap-3 border-t border-white/10 px-4 sm:px-6">
        <span className="shrink-0 text-[11px] text-[#91c9a4] sm:text-xs">
          visitor ~ %
        </span>

        <input type="text" aria-label="Comando do terminal" autoComplete="off" autoCapitalize="none"
          spellCheck={false} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} placeholder="/help"
          className="min-w-0 flex-1 bg-transparent text-xs text-white caret-[#91c9a4] outline-none placeholder:text-white/20" />

        <button type="submit" aria-label="Executar comando"
          className="text-white/40 transition-colors hover:text-white">
          &#8629;
        </button>
      </form>
    </div>
  );
}
