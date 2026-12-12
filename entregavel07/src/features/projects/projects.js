
const projects = [
  {
    id: 1,
    title: "OGMO Automation",
    image: "/images/ogmo.png",
    category: "Full Stack",
    type: "Business automation",
    description:
      "Plataforma de automação de processos internos, integrada ao WhatsApp e a um painel administrativo para gerenciamento de atendimentos e solicitações.",
    technologies: [
      "TypeScript",
      "Node.js",
      "React",
      "PostgreSQL",
      "Evolution API",
      "Docker",
    ],
  },
  {
    id: 2,
    title: "Backend Barbearia",
    category: "Backend",
    type: "REST API",
    description:
      "API RESTful desenvolvida em TypeScript, com operações CRUD.",
    technologies: ["TypeScript", "API REST", "CRUD"],
    github: "https://github.com/gabrielsilveiralim/backend-barbearia",
  },
  {
    id: 3,
    title: "Neuron Backend",
    image: "/images/neuron.png",
    category: "AI / Backend",
    type: "AI knowledge system",
    description:
      "Backend de uma aplicação de segundo cérebro com inteligência artificial, utilizando SQL e tecnologias Node.js para gerenciar os dados e a lógica da aplicação.",
    technologies: ["TypeScript", "Node.js", "Express", "SQL", "Supabase", "RAG", "Gemini"],
    github: "https://github.com/gabrielsilveiralim/neuron-backend",
    demo: "https://neuron-backend.up.railway.app",
  },
  {
    id: 4,
    title: "Spring Order System",
    image: "/images/mensageria.png",
    category: "Backend",
    type: "Order system",
    description:
      "Sistema de pedidos desenvolvido com Spring Boot, persistência de dados e mensageria para comunicação por eventos.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "PostgreSQL",
      "RabbitMQ",
      "Docker Compose",
    ],
    github: "https://github.com/gabrielsilveiralim/spring-order-system",
  },
];

export default projects;

