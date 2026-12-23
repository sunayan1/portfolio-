// Verified against the resume provided by Sunayan Duwal, the public GitHub
// profile (github.com/sunayan1), and the LinkedIn profile URL.
// Edit this file to change identity, intro copy, or contact details.

export const personal = {
  name: "Sunayan Duwal",
  title: "Computer Engineering Undergraduate",
  institution: "Khwopa College of Engineering",
  email: "sunayanduwal999@gmail.com",
  // WhatsApp uses the international format without "+" or spaces.
  // The country code (977, Nepal) is assumed from the mobile number on the resume.
  whatsappNumber: "9779866297538",
  github: "https://github.com/sunayan1",
  linkedin: "https://www.linkedin.com/in/sunayan-duwal-1710432a0/",
  statement:
    "I am most interested in the systems around language models: the data they learn from, the retrieval that feeds them, and the tools that act on their output.",
  background: [
    "I am a computer engineering undergraduate at Khwopa College of Engineering. My work so far has centred on natural language processing, retrieval-augmented generation, and the backend software that connects models to documents, meetings, and people.",
    "Much of my research has been done with a four-person team. We built a hate speech detection system for Romanized Nepali, a widely used language with little NLP tooling, and we are developing QuantRAG, a hybrid quantum-classical retrieval system for disaster management in Nepal. Alongside that, I build FastAPI and Node.js services, and I have been working through the foundations of neural networks in Andrej Karpathy's Neural Networks: Zero to Hero.",
    "Outside of code, I led the outreach and sponsorship work for the Hult Prize on-campus program at Khwopa College and serve as Joint Secretary of the college IT Club.",
  ],
} as const;
