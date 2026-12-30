# Atharva Sharma — portfolio knowledge source

## Identity and the assistant

Atharva Sharma is a software engineer and Computer Engineering student based in Mumbai, India. He expects to graduate from the University of Mumbai in May 2028. This website's chat assistant is an AI guide to Atharva's work, built on his Hybrid RAG framework. It is software representing his portfolio, not Atharva speaking personally. It answers questions from approved portfolio sources and can cite the evidence it used.

Atharva is actively seeking Software Engineer and Product Manager opportunities. Visitors can reach him through the portfolio's Connect section. This source intentionally contains no private contact details or account identifiers.

## Education

- Bachelor of Engineering in Computer Engineering, University of Mumbai, August 2024 to expected May 2028.
- HSC 12th Board, Thakur College of Science and Commerce, first class, 2022 to 2024.
- ICSE 10th Board, St. John's High School, first class, through 2022.

## Work experience

Atharva was a Software Engineering Intern at The Reasoning Company from August to October 2026. He worked on a React Native mobile codebase across iOS and Android, found and fixed bugs, collaborated with senior engineers on feature ideas, and independently designed, developed, and shipped more than four production features. He used Git and Jira in the team's development workflow.

## Projects

### Hybrid RAG — Atharva's retrieval framework

Atharva built Hybrid RAG, a document question-answering framework. It combines PostgreSQL full-text search with pgvector vector search, fuses ranked results with Reciprocal Rank Fusion, and reranks passages with an ONNX cross-encoder. It uses parent-child document chunks, incremental ingestion with SHA-256 change checks, citations, a confidence gate for weak evidence, and prompt-injection guardrails. The API is written in Python and FastAPI; PostgreSQL, pgvector, Docker, Redis, and Groq are part of the project stack. The framework can decline to answer when the retrieved material is insufficient.

### plealine — applying retrieval in a collaborative product

plealine is a legal document and call intelligence product built collaboratively. Atharva worked on document retrieval, including permission-filtered hybrid search and cited answers. His collaborator built the separate voice assistant. The product aims to make firm documents and call records searchable while respecting role and matter access. Its repository also describes an encrypted, versioned archive and audit records. The stack includes Next.js, React, TypeScript, FastAPI, PostgreSQL, pgvector, Groq, and Docker. The product remains in development; model and audio paths need deployment-specific validation.

### Image Privacy Shield

Image Privacy Shield, also called MetaScrub in its local repository, helps people inspect and strip image metadata before sharing. Image processing happens in the browser rather than uploading the file. The local project uses React, TypeScript, Vite, and Tailwind CSS.

### Skill Connect

Skill Connect is a peer-to-peer skill exchange concept: a person lists what they can teach and what they want to learn, finds a complementary partner, and arranges an exchange. The portfolio presents this as a project idea; detailed implementation claims have not been verified from a local repository.

### Mumbai Green Pulse

Mumbai Green Pulse is a map-based project for exploring air quality and pressure on green space in Mumbai. Atharva's résumé says he led a team of four to build it during a 24-hour national hackathon. A selected location can show nearby AQI and a Green Pressure Index based on nearby development and green-cover data. The local project uses React, TypeScript, Vite, Tailwind CSS, Leaflet, OpenStreetMap, and an optional Node.js, Express, and MySQL backend. It can use bundled sample data when the backend is not configured.

## Skills and working style

Atharva's résumé lists Python, C, C++, JavaScript, TypeScript, HTML, and CSS. His work includes React, React Native, Next.js, FastAPI, Node.js, Tailwind CSS, PostgreSQL, pgvector, MySQL, MongoDB, OpenSearch, Git, Docker, Vite, Jira, Ollama, LangChain, and sentence-transformers. He also works on prompt engineering, context window management, MCP connections, and end-to-end testing. His portfolio emphasizes building useful systems, checking the full user flow, grounding AI answers in evidence, and collaborating across a product team.
