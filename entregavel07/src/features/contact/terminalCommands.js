import contactLinks from "./contactLinks";

const links = Object.fromEntries(
  contactLinks.map((link) => [
    link.label.toLowerCase(),
    link,
  ])
);

export const terminalCommands = [
  {
    name: "/contato",
    description: "Exibir canais de contato",
  },
  {
    name: "/email",
    description: "Enviar um e-mail",
  },
  {
    name: "/whatsapp",
    description: "Iniciar uma conversa",
  },
  {
    name: "/linkedin",
    description: "Acessar perfil profissional",
  },
  {
    name: "/github",
    description: "Visualizar repositorios",
  },
  {
    name: "/curriculo",
    description: "Visualizar curriculo",
  },
  {
    name: "/help",
    description: "Exibir comandos disponiveis",
  },
  {
    name: "/history",
    description: "Historico de comandos",
  },
  {
    name: "/clear",
    description: "Limpar terminal",
  },
];

const channels = {
  "/email": links.email,
  "/linkedin": links.linkedin,
  "/github": links.github,
  "/curriculo": contactLinks.find((link) => link.href.includes("drive.google.com")),
  "/whatsapp": {
    label: "WhatsApp",
    href: "https://wa.me/5598985814319",
    external: true,
  },
};

export function executeCommand(command, history = []) {
  const normalized = command.trim().toLowerCase();

  if (channels[normalized]) {
    return {
      type: "links",
      links: [channels[normalized]],
    };
  }

  switch (normalized) {
    case "/contato":
      return {
        type: "links",
        links: [
          channels["/email"],
          channels["/whatsapp"],
          channels["/linkedin"],
        ].filter(Boolean),
      };

    case "/help":
      return {
        type: "help",
      };

    case "/history":
      return {
        type: "text",
        text: history.length
          ? history.join("\n")
          : "Nenhum comando executado.",
      };

    case "/clear":
      return {
        type: "clear",
      };

    default:
      return {
        type: "error",
        text: "Comando nao encontrado. Digite /help.",
      };
  }
}
