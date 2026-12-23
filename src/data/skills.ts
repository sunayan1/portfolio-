import type { SkillGroup } from "@/types/content";

// Sources: resume skills section, plus technologies confirmed in the project
// READMEs and notebooks (PyTorch, PennyLane, FAISS, TypeScript, Docker).

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Bash"],
  },
  {
    label: "AI and machine learning",
    items: [
      "Natural language processing",
      "BERT fine-tuning",
      "Hugging Face Transformers",
      "PyTorch",
      "scikit-learn",
      "Pandas",
    ],
  },
  {
    label: "Generative AI and agents",
    items: ["Retrieval-augmented generation", "Groq", "Google Gemini", "ElevenLabs", "MeetingBaaS"],
  },
  {
    label: "Quantum-classical research",
    items: ["PennyLane", "FAISS", "BGE-M3 embeddings", "Matryoshka Representation Learning"],
  },
  {
    label: "Backend and data",
    items: ["FastAPI", "Node.js", "Express.js", "Supabase", "pgvector", "Qdrant", "Redis", "Notion API", "Multer"],
  },
  {
    label: "Systems and tools",
    items: ["Linux (Fedora, Ubuntu)", "Git", "SSH", "Docker", "Postman", "Discord.py", "Remote server management"],
  },
];
