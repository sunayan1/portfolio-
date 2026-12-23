import type { Project } from "@/types/content";

// Sources: resume (provided by the owner), GitHub READMEs and repository
// contents. Results are quoted only where the README or resume documents them.
// Hate Speech Detection and ESIA Compliance Checker have no public repository
// link, so no GitHub link is shown for them.

export const projects: Project[] = [
  {
    slug: "hate-speech-detection",
    title: "Hate Speech Detection",
    subtitle: "Multi-class detection in Romanized Nepali using BERT",
    year: "2026",
    status: "Paper in preparation",
    summary:
      "A two-stage text classifier for Romanized Nepali, a language used widely online that has little NLP tooling behind it.",
    problem:
      "Most moderation tooling is built for languages with large NLP resources, which leaves Romanized Nepali with almost no support.",
    approach:
      "With a four-person research team, I helped curate a dataset of 22,258 samples from Reddit and Discord. A binary model separates hate from non-hate, and a second model sorts hateful samples into Offensive, Community-Based, or Gender-Based.",
    highlights: [
      "Primary binary model reaches a macro F1 of 0.8601",
      "Secondary category model reaches a macro F1 of 0.8255",
      "Custom dataset that captures lexicon, profanity, and context",
    ],
    technologies: ["Python", "Hugging Face Transformers", "BERT", "FastAPI", "React.js"],
    art: "hate-speech",
  },
  {
    slug: "quantrag",
    title: "QuantRAG",
    subtitle: "A quantum-classical hybrid retrieval-augmented QA system for disaster management in Nepal",
    year: "2026",
    status: "Ongoing research",
    summary:
      "A retrieval pipeline that passes document embeddings through variational quantum circuits before searching them, compared against a classical baseline.",
    problem:
      "Dense embeddings are large, and compressing them for retrieval can throw away information. Early experiments with PCA and autoencoder compression lost significant features.",
    approach:
      "Document embeddings are compressed, encoded into qubits, entangled, and measured back into a fused classical embedding for FAISS search. The public notebooks compare a classical BGE-M3 pipeline with 4-qubit and 6-qubit circuit variants on the same dataset.",
    highlights: [
      "Classical and quantum-enhanced retrieval pipelines built on the same data",
      "Disaster-management QA dataset in BEIR format",
      "Matryoshka Representation Learning under investigation as another compression option",
    ],
    technologies: ["BGE-M3", "FAISS", "PennyLane", "PyTorch", "scikit-learn", "Jupyter Notebook"],
    art: "quantrag",
    repoUrl: "https://github.com/sunayan1/QuantRag",
  },
  {
    slug: "ingestion-and-conversational-pipeline",
    title: "Ingestion and Conversational Pipeline",
    subtitle: "Document ingestion and conversational RAG API",
    year: "2026",
    summary:
      "A FastAPI backend with two APIs. One ingests PDF and text files into a vector store, and the other answers questions over them in multi-turn chat.",
    problem:
      "I wanted document question answering that runs without external embedding services and keeps every step of retrieval and prompting under my control.",
    approach:
      "Two chunking strategies, fixed-size with overlap and recursive structure-aware splitting, feed local sentence-transformers embeddings into Qdrant. Retrieval, prompt construction, and the LLM call are separate functions rather than a prebuilt chain.",
    highlights: [
      "Two selectable chunking strategies",
      "Redis-backed session memory for multi-turn conversations",
      "LLM-based interview booking detector that persists structured details to SQLite",
    ],
    technologies: ["FastAPI", "Qdrant", "Redis", "SQLAlchemy", "sentence-transformers", "Groq", "pypdf"],
    art: "ingestion",
    repoUrl: "https://github.com/sunayan1/Ingestion-and-Conversation-API-RAG-pipeline-",
  },
  {
    slug: "esia-compliance-checker",
    title: "ESIA Compliance Checker",
    subtitle: "Compliance checking for hydropower projects",
    year: "2026",
    summary:
      "A checker that evaluates hydropower ESIA documents against all 183 IFC Performance Standards, a review that typically needs expensive international consultants.",
    problem:
      "Environmental and social impact assessments are checked by hand against international standards, which is slow and costly.",
    approach:
      "ESIA documents are chunked and embedded with Gemini Embeddings, then stored in Supabase pgvector for semantic retrieval. A cascade dependency resolver propagates root gap failures across dependent metrics, mirroring how gap analysis is reviewed.",
    highlights: [
      "Automated evaluation against all 183 IFC Performance Standards",
      "Cascade resolver that traces root gap failures through dependent metrics",
    ],
    technologies: ["FastAPI", "Supabase", "pgvector", "Gemini Flash 2.5", "Gemini Embeddings", "React.js"],
    art: "esia",
  },
  {
    slug: "meetingmind",
    title: "MeetingMind",
    subtitle: "Meeting intelligence that turns recordings into Notion tasks",
    year: "2026",
    summary:
      "An end-to-end agentic pipeline that joins or receives a meeting, transcribes it, and places the action items on a Notion kanban board.",
    problem:
      "Action items get lost between the call and the task tracker, and somebody has to copy them over by hand.",
    approach:
      "A meeting bot from MeetingBaaS joins Zoom, Google Meet, or Teams, or a recording is uploaded. ElevenLabs produces a transcript with speaker labels, and a Groq-hosted Llama model extracts tasks with assignees and status before the FastAPI backend writes them to Notion.",
    highlights: [
      "Works with Zoom, Google Meet, and Teams through MeetingBaaS",
      "Assigns tasks by name and role, and detects status from context",
      "Creates Notion kanban cards automatically",
    ],
    technologies: ["TypeScript", "FastAPI", "ElevenLabs", "Groq", "Notion API", "MeetingBaaS"],
    art: "meetingmind",
    repoUrl: "https://github.com/sunayan1/MeetingMind",
  },
  {
    slug: "phishing-website-classifier",
    title: "Phishing Website Classifier",
    subtitle: "BERT-based classifier for URLs and page content",
    summary:
      "A binary classifier that flags phishing websites from URLs and page content, built by training only the pooling layer of BERT.",
    problem:
      "Fine-tuning every layer of BERT on a small dataset risks overfitting and can wash out the general language knowledge the model already has.",
    approach:
      "The base layers of bert-base-uncased stay frozen, and only the pooler layer is trained. The pretrained language knowledge is kept, and the classification boundary is learned for this task.",
    highlights: [
      "Reported accuracy of 89.1%, AUC of 0.945, and macro F1 of 0.87",
      "Fine-tuned on a public phishing site classification dataset",
    ],
    technologies: ["BERT", "bert-base-uncased", "Hugging Face Datasets", "Jupyter Notebook"],
    art: "phishing",
    repoUrl: "https://github.com/sunayan1/phishing-website-classifier-",
  },
];
