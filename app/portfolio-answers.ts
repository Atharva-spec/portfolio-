type Entry = { id: string; answer: string; questions: string[] };

export const portfolioAnswers: Entry[] = [
  {
    id: "assistant",
    answer: "I’m Atharva Sharma’s portfolio guide, not Atharva himself. I can answer questions about his projects, experience, education, skills, and availability using curated portfolio information.",
    questions: ["Who are you?", "What is this chat?", "Are you Atharva himself?", "What can this portfolio assistant do?", "Is this a person or a bot?", "who r u", "what can i ask you", "can you tell me who you are"],
  },
  {
    id: "profile",
    answer: "Atharva Sharma is a Mumbai-based Computer Engineering student and software engineer. He builds AI and product experiences, with work spanning retrieval systems, mobile apps, backend development, and end-to-end testing.",
    questions: ["Who is Atharva Sharma?", "Tell me about Atharva", "Introduce Atharva", "What is Atharva's background?", "Give me a short bio of Atharva", "tell me about this guy", "who is the person behind this portfolio"],
  },
  {
    id: "location",
    answer: "Atharva is based in Mumbai, India. He also studies at the University of Mumbai.",
    questions: ["Where is Atharva?", "Where does Atharva live?", "Where do you stay?", "Which city is Atharva based in?", "Is Atharva in Mumbai?", "where does atharva stay", "where is he from", "which city does he live in"],
  },
  {
    id: "degree",
    answer: "Atharva is studying for a Bachelor of Engineering in Computer Engineering at the University of Mumbai.",
    questions: ["What is Atharva studying?", "What degree is Atharva doing?", "Where does he study engineering?", "Which university does Atharva attend?", "What do you study?", "what is he studying", "what does atharva study"],
  },
  {
    id: "graduation",
    answer: "Atharva began his Computer Engineering degree in August 2024 and expects to graduate in May 2028.",
    questions: ["When will Atharva graduate?", "What is his graduation year?", "When does he finish his degree?", "Is Atharva graduating in 2028?", "What year does Atharva complete college?"],
  },
  {
    id: "earlier-education",
    answer: "Before university, Atharva completed HSC at Thakur College of Science and Commerce and ICSE at St. John’s High School. His résumé lists first-class results for both.",
    questions: ["Where did Atharva complete 12th?", "Which school did he go to?", "What was his HSC college?", "Where did he do ICSE?", "Tell me about his earlier education"],
  },
  {
    id: "open-to-work",
    answer: "Yes. Atharva is actively looking for work and is open to opportunities where he can build useful products with a team.",
    questions: ["Is Atharva open to work?", "Is he actively looking for a job?", "Can I hire Atharva?", "Is he seeking opportunities?", "Is Atharva available for work?", "is he open to work", "is atharva hiring ready", "is he looking for work"],
  },
  {
    id: "roles",
    answer: "Atharva is interested in Software Engineer and Product Manager roles. His résumé highlights software engineering, and his portfolio also states his interest in product management.",
    questions: ["Which roles interest Atharva?", "What positions is he applying for?", "Is he interested in product management?", "Does he want software engineering roles?", "What jobs is Atharva looking for?", "what kind of jobs does he want", "which roles is he open to"],
  },
  {
    id: "internship",
    answer: "Atharva was a Software Engineering Intern at The Reasoning Company from August to October 2026. He worked with a product and engineering team on a React Native mobile app.",
    questions: ["Where did Atharva intern?", "What company did he work for?", "Tell me about his internship", "What is his work experience?", "Was he at The Reasoning Company?", "where has he worked", "what work experience does atharva have"],
  },
  {
    id: "internship-work",
    answer: "During his internship, Atharva triaged bugs across iOS and Android, collaborated on feature ideas, and independently designed, developed, and shipped more than four production features. He used Git and Jira in the team workflow.",
    questions: ["What did he build during his internship?", "How many features did Atharva ship?", "What did Atharva do at The Reasoning Company?", "Did he work on iOS and Android?", "How did he use Git and Jira?"],
  },
  {
    id: "projects",
    answer: "Atharva’s featured projects are Hybrid RAG, plealine, Image Privacy Shield, Skill Connect, and Mumbai Green Pulse. Hybrid RAG is his retrieval framework; plealine shows how he applies that work in a collaborative product.",
    questions: ["What projects has Atharva built?", "List all his projects", "Show me his portfolio projects", "Which projects are featured here?", "Tell me about Atharva's projects"],
  },
  {
    id: "hybrid-overview",
    answer: "Hybrid RAG is Atharva’s document question-answering framework. It retrieves relevant passages from documents, generates grounded answers, and can withhold an answer when the evidence is weak.",
    questions: ["What is Hybrid RAG?", "Tell me about Atharva's RAG framework", "What is NexusRAG?", "Did Atharva build his own RAG?", "Explain his document question answering project"],
  },
  {
    id: "hybrid-retrieval",
    answer: "Hybrid RAG combines PostgreSQL keyword search with pgvector similarity search. Reciprocal Rank Fusion merges the result lists, then an ONNX cross-encoder reranks passages before the answer is generated.",
    questions: ["How does Hybrid RAG work?", "Why combine keyword and vector search?", "What is reciprocal rank fusion in his RAG?", "How does pgvector work with full text search?", "What is the retrieval pipeline?"],
  },
  {
    id: "hybrid-trust",
    answer: "Atharva’s RAG uses citations so readers can inspect its evidence, a confidence gate to refuse weakly supported answers, and guardrails against prompt injection. Its ingestion pipeline also uses parent-child chunks and SHA-256 checks to skip unchanged files.",
    questions: ["How does his RAG avoid hallucinations?", "Does Hybrid RAG show citations?", "What is confidence gating?", "Can his RAG refuse a weak answer?", "How does he guard against prompt injection?", "what happens if his rag does not know", "will his rag guess an answer"],
  },
  {
    id: "hybrid-stack",
    answer: "Hybrid RAG uses Python and FastAPI, PostgreSQL with pgvector and full-text search, an ONNX cross-encoder, Redis, Docker, and Groq for generation.",
    questions: ["What is the Hybrid RAG tech stack?", "Which tools power his RAG?", "Does the RAG use FastAPI and PostgreSQL?", "Where does ONNX fit in Hybrid RAG?", "Does he use Groq or Redis in his RAG?"],
  },
  {
    id: "plealine-overview",
    answer: "plealine is a legal document and call intelligence product built collaboratively. It aims to make firm documents and call records searchable while giving answers that point back to their sources.",
    questions: ["What is plealine?", "Explain the plealine project", "Is plealine for legal documents?", "What does plealine do with calls?", "Tell me about the legal intelligence product"],
  },
  {
    id: "plealine-role",
    answer: "Atharva worked on plealine’s document retrieval and permission-filtered hybrid search. His collaborator built the separate voice assistant. The project demonstrates how Atharva applies his retrieval work in a team.",
    questions: ["What was Atharva's role in plealine?", "Who built the voice assistant in plealine?", "Did he build the RAG part of plealine?", "How did he collaborate on plealine?", "What did his teammate build?"],
  },
  {
    id: "plealine-security",
    answer: "plealine filters document access by role and assigned matter before passages reach the answering model. Its repository also describes an encrypted, versioned archive and audit records. Its stack includes Next.js, FastAPI, PostgreSQL, pgvector, Groq, and Docker.",
    questions: ["How does plealine control document access?", "Does plealine filter by role and matter?", "What is the plealine tech stack?", "Does plealine have an encrypted archive?", "How are plealine answers audited?"],
  },
  {
    id: "image-privacy",
    answer: "Image Privacy Shield, called MetaScrub in its local repository, lets people inspect and remove image metadata before sharing. The image is processed in the browser rather than uploaded. It uses React, TypeScript, Vite, and Tailwind CSS.",
    questions: ["What is Image Privacy Shield?", "What does MetaScrub do?", "How does it remove image metadata?", "Are photos uploaded to a server?", "Which technologies are used for Image Privacy Shield?", "what does the photo privacy app do", "tell me about his image tool"],
  },
  {
    id: "skill-connect",
    answer: "Skill Connect is a peer-to-peer skill exchange idea. People list what they can teach and what they want to learn, find a complementary partner, and arrange an exchange. The current portfolio does not claim a verified implementation stack for it.",
    questions: ["What is Skill Connect?", "How does the skill exchange work?", "Can people find peers to learn from?", "What is the idea behind Skill Connect?", "Do people trade skills in that project?", "what is the skill swap idea", "tell me about the peer learning app"],
  },
  {
    id: "mumbai-overview",
    answer: "Mumbai Green Pulse is a map-based dashboard for exploring air quality and pressure on urban green space. Atharva’s résumé says he led a team of four to build it during a 24-hour national hackathon.",
    questions: ["What is Mumbai Green Pulse?", "Tell me about the Mumbai hackathon project", "Did Atharva lead the Green Pulse team?", "What does the urban dashboard show?", "How many people built Mumbai Green Pulse?", "what is the mumbai map project", "tell me about the green pulse map"],
  },
  {
    id: "mumbai-features",
    answer: "Mumbai Green Pulse shows nearby AQI and a Green Pressure Index based on development and green-cover data around a selected point. It uses React, TypeScript, Vite, Tailwind CSS, Leaflet and OpenStreetMap, with an optional Node.js, Express, and MySQL backend. It can also run with sample data.",
    questions: ["What is the Green Pressure Index?", "How does Mumbai Green Pulse show AQI?", "What tech stack does Mumbai Green Pulse use?", "Does the map use Leaflet and OpenStreetMap?", "Can Mumbai Green Pulse work with sample data?"],
  },
  {
    id: "technical-skills",
    answer: "Atharva uses Python, C, C++, JavaScript, TypeScript, HTML, and CSS. His work also includes React, React Native, Next.js, FastAPI, Node.js, Tailwind CSS, PostgreSQL, pgvector, MySQL, MongoDB, OpenSearch, Git, Docker, Vite, and Jira.",
    questions: ["What programming languages does Atharva know?", "What is his technical skill set?", "Which frameworks has Atharva used?", "What databases does he work with?", "What tools are in his stack?", "tell me about his skills", "what skills does atharva have"],
  },
  {
    id: "engineering-practice",
    answer: "Alongside retrieval, Atharva works on prompt engineering, context window management, MCP connections, and end-to-end testing. He is interested in applied AI, backend engineering, and product development, with an emphasis on useful systems and verifiable answers.",
    questions: ["Does Atharva do prompt engineering?", "How does he manage context windows?", "Can he connect tools using MCP?", "Does he do end to end testing?", "What areas of engineering interest him?", "what is he good at besides rag", "does he know mcp"],
  },
  {
    id: "connect",
    answer: "Use the Connect section of this portfolio to reach Atharva through its Email, LinkedIn, or GitHub links. The page keeps account details out of the visible labels.",
    questions: ["How can I contact Atharva?", "Where can I connect with him?", "Is his LinkedIn on the portfolio?", "Can I see his GitHub?", "How do I reach out about a role?"],
  },
  {
    id: "hybrid-architecture",
    answer: "Hybrid RAG takes documents through parsing, normalization, parent-child chunking and embeddings. At question time it searches both lexical and vector indexes, fuses the ranked results, reranks passages, checks evidence strength, then generates a cited answer or refuses when support is weak. The FastAPI service also exposes query and streaming endpoints.",
    questions: ["Explain Hybrid RAG in depth", "Walk me through the full Hybrid RAG architecture", "Give a detailed overview of the RAG pipeline", "What happens end to end in Hybrid RAG?", "Describe the complete document answering flow"],
  },
  {
    id: "hybrid-ingestion",
    answer: "Hybrid RAG ingests PDF, Office, text, Markdown and HTML sources. It splits them into smaller retrieval chunks with larger parent passages for answer context. SHA-256 hashes let incremental sync skip unchanged files and replace or purge changed or deleted sources. Text extraction from image-only PDFs still needs OCR.",
    questions: ["How does Hybrid RAG ingest documents?", "Explain the RAG chunking strategy", "What happens when a RAG source file changes?", "How does incremental indexing work in Hybrid RAG?", "Can Hybrid RAG read scanned PDFs?"],
  },
  {
    id: "hybrid-search",
    answer: "For each question, Hybrid RAG searches PostgreSQL full-text indexes for exact terms and pgvector HNSW for semantic similarity. Reciprocal Rank Fusion combines positions from both ranked lists without requiring comparable raw scores. An ONNX cross-encoder then scores candidate passages against the question more precisely before the confidence gate.",
    questions: ["Explain the Hybrid RAG search algorithm", "How are lexical and vector results fused?", "Why does the RAG rerank after fusion?", "How does the ONNX cross encoder fit the retrieval flow?", "What are HNSW and reciprocal rank fusion doing?"],
  },
  {
    id: "hybrid-safety",
    answer: "The pipeline checks input for injection patterns, sanitizes retrieved document text, gates low-confidence results and filters generated output. It resolves citations against retrieved passages; a document-grounded answer without a valid citation is refused. Its confidence score is a heuristic retrieval gate, not a calibrated probability or a guarantee of truth.",
    questions: ["What safeguards are inside Hybrid RAG?", "How does Hybrid RAG verify its citations?", "What happens when the RAG evidence is weak?", "Is the RAG confidence score a probability?", "How is prompt injection handled by the RAG?"],
  },
  {
    id: "hybrid-memory",
    answer: "Hybrid RAG can keep an explicitly named conversation session in Redis for 24 hours. Follow-up questions can be rewritten with that conversation context before retrieval. The project also exposes a memory-clear endpoint and local evaluation utilities for answer relevance, faithfulness and retrieval quality; these are tools for testing, not claims of measured production accuracy.",
    questions: ["How does Hybrid RAG remember conversations?", "Does the RAG support follow up questions?", "What is Redis used for in Hybrid RAG?", "How is the RAG evaluated?", "Can a RAG conversation be cleared?"],
  },
  {
    id: "plealine-architecture",
    answer: "plealine combines a Next.js interface, FastAPI service, PostgreSQL and pgvector, and an encrypted file archive. Users sign in, ask about firm documents or calls, and receive answers with document-page or call-speaker-time references. The repository describes one deployment and database per firm. It is a demo-stage product whose model and audio paths still need a real-world validation run.",
    questions: ["Explain plealine in depth", "Walk through the plealine architecture", "How do the plealine frontend and backend work together?", "Give a detailed overview of plealine", "What is the end to end plealine workflow?"],
  },
  {
    id: "plealine-permissions",
    answer: "plealine applies role and assigned-matter filters inside the search query, before a passage can reach the answering model. Partners can access all matters; associates and clerks see assigned matters; HR has its own document access; admins manage settings without automatically seeing client matters. This keeps retrieval scoped to what the signed-in person may read.",
    questions: ["How exactly does plealine enforce permissions?", "Can a plealine admin read every client matter?", "When are plealine access filters applied?", "How are roles and matters used in plealine search?", "Why cannot the model see unauthorized plealine documents?"],
  },
  {
    id: "plealine-retrieval",
    answer: "The legal search combines meaning-based and keyword retrieval, rank fusion, an optional reranker and a not-found gate. Searchable content includes documents and transcript segments. Answers cite the underlying document and page or the call, speaker and timestamp, so a user can check the evidence behind a claim.",
    questions: ["How does plealine retrieve legal evidence?", "What does a plealine answer cite?", "Can plealine search call transcripts?", "Why use hybrid search in plealine?", "How does plealine avoid unsupported answers?"],
  },
  {
    id: "plealine-archive",
    answer: "plealine stores files in an encrypted archive with versioning, retention and per-firm deduplication. On upload it records who added a file, when, from which device and IP, plus a SHA-256 fingerprint. Append-only audit records and an HMAC-chained ledger support later integrity checks, including comparing an external copy against the archived version.",
    questions: ["How does the plealine archive protect documents?", "Explain plealine versioning and deduplication", "What is the chain of custody in plealine?", "How can plealine detect file tampering?", "What does the HMAC ledger do?"],
  },
  {
    id: "plealine-collaboration",
    answer: "Atharva worked on document retrieval and permission-filtered hybrid search in plealine. His collaborator built the separate voice assistant. The product joins both streams through a shared application for firm documents and call records; the repository distinguishes written and tested paths from speech-model paths that still require real audio and model validation.",
    questions: ["What did Atharva personally build in plealine?", "Who owned plealine retrieval versus voice?", "How did the plealine collaborators split the work?", "What remains to validate for plealine voice?", "Explain Atharva contribution to plealine in detail"],
  },
  {
    id: "privacy-workflow",
    answer: "Image Privacy Shield, called MetaScrub in its local repository, accepts images in the browser, reads available metadata for review, redraws each image into a canvas and downloads a cleaned copy. One cleaned image downloads directly; multiple cleaned images can be packed into a ZIP. The image-processing flow stays client-side.",
    questions: ["Explain Image Privacy Shield in depth", "Walk through the MetaScrub workflow", "How does a user clean and download photos?", "What happens after an image is dropped into MetaScrub?", "Can MetaScrub clean multiple images at once?"],
  },
  {
    id: "privacy-metadata",
    answer: "MetaScrub reads metadata with ExifReader and flags sensitive categories such as GPS coordinates, device make and model, timestamps, and identity fields. It also detects JPEG MakerNote and embedded thumbnail blocks separately. The report presents what was found before the user strips the image.",
    questions: ["Which metadata does Image Privacy Shield inspect?", "Can MetaScrub detect GPS and device data?", "What are MakerNote and embedded thumbnails in MetaScrub?", "How does the privacy report inspect an image?", "Does it show timestamps and identity fields?"],
  },
  {
    id: "privacy-stripping",
    answer: "The cleaning function loads the image into a browser canvas, redraws its pixels and exports a fresh JPEG, PNG or WebP blob. That removes the source file’s EXIF, IPTC, XMP and embedded thumbnail blocks from the output. JPEG export uses quality 0.95, so the cleaned image is re-encoded and may differ in size or pixel compression.",
    questions: ["How does MetaScrub actually remove metadata?", "Why does Image Privacy Shield use canvas redraw?", "Does the cleaned image keep its original encoding?", "What image formats can MetaScrub export?", "What happens to EXIF and XMP when scrubbing?"],
  },
  {
    id: "privacy-risk",
    answer: "MetaScrub calculates a simple privacy score from detected fields: GPS contributes the most, followed by device, time and identity fields, with an extra JPEG hidden-block signal. It labels scores low, medium or high for the user. This is a product heuristic for awareness, not a security certification or a guarantee that every possible metadata format was detected.",
    questions: ["How is the MetaScrub privacy score calculated?", "Why does GPS raise the risk score?", "What do low medium and high mean in Image Privacy Shield?", "Is the privacy score a security guarantee?", "How does MetaScrub rank metadata risk?"],
  },
  {
    id: "privacy-limits",
    answer: "The project keeps image processing in the browser, but its own interface notes that PNG metadata detection is limited even though stripping is still applied. Parsing can also fail and return an empty report. A cleaned download should be checked with an independent metadata tool before making a high-stakes privacy claim.",
    questions: ["What are the limitations of Image Privacy Shield?", "Can MetaScrub detect every PNG metadata field?", "What if image metadata parsing fails?", "Is browser scrubbing a privacy guarantee?", "How should a cleaned photo be verified?"],
  },
  {
    id: "skill-workflow",
    answer: "Skill Connect is presented as a peer-to-peer exchange concept. A person lists a skill they can teach and one they want to learn, looks for someone with a complementary pairing, then arranges a two-way learning exchange. The available portfolio material describes this workflow; I could not verify an implemented app flow from a local checkout.",
    questions: ["Explain Skill Connect in depth", "How would a Skill Connect exchange work step by step?", "What is the detailed Skill Connect workflow?", "How do learners use the Skill Connect concept?", "Walk me through a peer skill exchange"],
  },
  {
    id: "skill-matching",
    answer: "The intended match is reciprocal: one person can teach something the other wants, and the other can offer a skill in return. That is the product idea shown in the portfolio. I cannot verify a ranking algorithm, recommendation model, or automated matching implementation from the available project files.",
    questions: ["How are people matched in Skill Connect?", "Does Skill Connect use a recommendation algorithm?", "What makes a complementary skill exchange?", "Is there automated matching in Skill Connect?", "How would Skill Connect pair two learners?"],
  },
  {
    id: "skill-value",
    answer: "Skill Connect aims to make learning collaborative and mutual rather than one-way. Its core proposition is that a useful skill can be exchanged for another skill, giving each participant a reason to teach and learn. The portfolio presents the idea, not verified adoption or outcome metrics.",
    questions: ["What problem does Skill Connect solve?", "Why would people use a skill exchange?", "What is the value of Skill Connect?", "How is Skill Connect different from a course?", "What benefit does peer learning offer in Skill Connect?"],
  },
  {
    id: "skill-status",
    answer: "The current portfolio presents Skill Connect as a project concept. I found its repository link in the portfolio, but no accessible local checkout and no verified implementation details in the available material. I therefore cannot claim that accounts, messaging, scheduling or matching are shipped features.",
    questions: ["What is the current status of Skill Connect?", "Is Skill Connect fully built?", "Which Skill Connect features are actually implemented?", "Can users already message on Skill Connect?", "What has been verified about the Skill Connect app?"],
  },
  {
    id: "skill-stack",
    answer: "The portfolio does not list a verified Skill Connect technology stack. The project is described through its peer-learning workflow rather than specific frameworks, databases or deployment choices. Its source repository would need to be inspected before giving a technical architecture answer.",
    questions: ["What tech stack does Skill Connect use?", "Is Skill Connect built with React?", "Which database powers Skill Connect?", "What is the Skill Connect architecture?", "What tools were used to build Skill Connect?"],
  },
  {
    id: "green-overview-detail",
    answer: "Mumbai Green Pulse is an interactive Mumbai map that combines air-quality exploration with a Green Pressure Index. Hovering or querying an area shows AQI, and clicking a point calculates pressure from nearby active construction and green zones. The frontend can use bundled sample data or an optional Node, Express and MySQL backend.",
    questions: ["Explain Mumbai Green Pulse in depth", "Walk through the Mumbai Green Pulse app", "Give a detailed overview of the green map", "How does the Mumbai dashboard work end to end?", "What can users do on Mumbai Green Pulse?"],
  },
  {
    id: "green-gpi",
    answer: "The Green Pressure Index filters construction projects and green zones by Haversine distance from the selected point. It counts active projects, sums their built area and averages nearby green coverage. The code calculates score as active-project count times built area divided by green-coverage percentage times 1,000, with explicit zero-coverage handling, then labels it low, medium or high. It is a project-specific indicator, not a standardized environmental index.",
    questions: ["How exactly is the Green Pressure Index calculated?", "What inputs go into Mumbai Green Pulse GPI?", "Why do active projects affect the pressure score?", "How does the map handle zero green coverage?", "Is the GPI a standardized environmental metric?"],
  },
  {
    id: "green-aqi",
    answer: "Mumbai Green Pulse looks up the nearest AQI monitoring zone to a map location, then adjusts the seeded AQI value using distance and a deterministic location-based variation. It maps the resulting number to a category and color for the interface. The repository can run with sample zones, so the displayed value should not be presented as a live sensor measurement unless a real data feed is connected and verified.",
    questions: ["How is Mumbai Green Pulse AQI estimated?", "Is the dashboard AQI a live sensor reading?", "How does it choose an AQI zone?", "What do the AQI map colors mean?", "Where does the green map air quality number come from?"],
  },
  {
    id: "green-backend",
    answer: "The frontend route layer calls an Express API when VITE_API_URL is configured; otherwise it uses in-app sample data and TypeScript logic. The optional backend reads MySQL tables for projects, green zones and AQI zones and exposes calculation and lookup endpoints. This makes the map demonstrable without a server while supporting a separate data service.",
    questions: ["Does Mumbai Green Pulse need a backend?", "How does the green map switch between sample and MySQL data?", "What does the Express backend provide?", "Which database does Mumbai Green Pulse use?", "Can the green dashboard run offline with sample data?"],
  },
  {
    id: "green-map",
    answer: "The map uses Leaflet and OpenStreetMap tiles, stays focused on Mumbai, shows an AQI tooltip on hover and drops a pin on click. The selected point triggers a Green Pressure Index calculation for nearby development and green areas, and the interface displays the result in a separate panel.",
    questions: ["How does the Mumbai Green Pulse map interaction work?", "What happens when I click a point on the map?", "Why does the map use Leaflet?", "How do AQI hover and GPI pin work together?", "Is the Mumbai map interactive?"],
  },
  {
    id: "bubble-context",
    answer: "Atharva works on context window management: choosing and organizing the instructions, conversation history, and retrieved evidence a model sees. The goal is to keep the relevant material available within the model’s context limit so the answer stays focused on the user’s task.",
    questions: ["How does Atharva manage context windows?", "What does context window management mean in his work?", "Does he work with AI context limits?", "How does he choose what goes into an AI prompt?", "What is Atharva approach to model context?", "what does atharva do with context windows", "tell me about context windows"],
  },
  {
    id: "bubble-prompting",
    answer: "Atharva designs prompts around the task, constraints, source evidence, and the expected output. He then reviews the response and refines the instructions when the result is unclear or unsupported. It is part of how he builds more reliable AI workflows.",
    questions: ["What does Atharva do in prompt engineering?", "How does he write prompts for AI systems?", "Can he design prompts?", "How does Atharva improve an AI prompt?", "What is his prompt engineering approach?"],
  },
  {
    id: "bubble-testing",
    answer: "Atharva tests the complete user path across interface, API, and data. That includes checking failures and the behavior a person actually sees, not only whether an isolated function works. His portfolio presents end-to-end testing as part of his engineering practice.",
    questions: ["How does Atharva do end to end testing?", "Does he test the whole user journey?", "What is his testing approach?", "How does he check frontend and backend together?", "Can Atharva test a product from start to finish?", "how does he test his work", "does he do e2e testing"],
  },
  {
    id: "bubble-verification",
    answer: "Atharva designs retrieval answers to be checked. His Hybrid RAG project provides citations to source passages and can withhold an answer when evidence is weak. This makes a response easier to inspect instead of asking a reader to trust unsupported text.",
    questions: ["What does built to be checked mean?", "How does Atharva make AI answers verifiable?", "Why does he care about proof in AI answers?", "Can users check where an answer came from?", "What does evidence based answering mean here?"],
  },
  {
    id: "bubble-citations",
    answer: "A citation points the reader to the passage that supports an answer. In Atharva’s retrieval work, cited answers let users return to a document or call record and inspect the evidence themselves. A citation is useful only when it resolves to a real source passage.",
    questions: ["Why are citations important to Atharva?", "What is the point of source citations?", "Where is the proof behind a RAG answer?", "How can a reader inspect an answer source?", "What does a cited answer show?"],
  },
  {
    id: "bubble-retrieval",
    answer: "Keyword search finds exact names and phrases; vector search can find related meaning expressed in different words. Atharva combines both in Hybrid RAG so one retrieval route can cover the other’s blind spots. The merged results are then reranked against the question.",
    questions: ["Why does Atharva use hybrid search?", "What is the difference between keyword and vector search?", "Why not use only vector search?", "How does hybrid retrieval help with exact names?", "What does combining search methods improve?"],
  },
  {
    id: "bubble-access",
    answer: "In plealine, document permissions are applied during retrieval, before passages are sent to the answering model. A signed-in person’s role and assigned matters determine what they may search. That is the idea behind the landing-page bubble “Access before answers.”",
    questions: ["What does access before answers mean?", "How does plealine protect restricted documents?", "Can the model read files a user cannot access?", "Why filter documents before generating an answer?", "How does Atharva handle access control in legal search?"],
  },
  {
    id: "bubble-shipping",
    answer: "At The Reasoning Company, Atharva worked on a React Native app across iOS and Android. He triaged bugs, collaborated on feature ideas, and independently shipped more than four production features using Git and Jira with the team.",
    questions: ["What has Atharva shipped to production?", "Has he worked on a real mobile product?", "What did shipping to production involve for him?", "How many live features did he build at his internship?", "Did Atharva work on both iOS and Android?"],
  },
  {
    id: "bubble-collaboration",
    answer: "Atharva has worked in two collaborative settings shown here. In plealine, he handled document retrieval while a collaborator built the separate voice assistant. During his internship, he worked with product and engineering teammates to ship mobile features.",
    questions: ["How does Atharva work with teammates?", "Has he collaborated on a project?", "What does working together mean in this portfolio?", "Who worked on plealine with Atharva?", "Did he work with a product team?", "how does he work with other people", "does atharva work well in a team"],
  },
  {
    id: "bubble-interests",
    answer: "Atharva is interested in applied AI, retrieval systems, backend engineering, and product development. His portfolio emphasizes useful products that help people find information and check the evidence behind an answer. He is also open to Software Engineer and Product Manager roles.",
    questions: ["What kinds of work interest Atharva?", "What does he like building?", "Which engineering areas is he interested in?", "What are his product interests?", "What does Atharva want to work on next?", "what does he want to build", "what is he interested in"],
  },
  {
    id: "bubble-toolkit",
    answer: "Atharva’s toolkit spans Python and TypeScript, React and Next.js, FastAPI, PostgreSQL and pgvector, plus Git and Docker. He also works on context window management, MCP connections, prompt engineering, and end-to-end testing. The specific tool depends on whether the job is an interface, backend, retrieval pipeline, or test flow.",
    questions: ["What is in Atharva toolkit?", "What skills does he use beyond RAG?", "What tools and practices does Atharva know?", "Does Atharva work with MCP connections?", "What is his broader engineering skill set?"],
  },
  {
    id: "bubble-confidence",
    answer: "In Hybrid RAG, a confidence gate checks whether retrieved passages are strong enough to support an answer. If they are not, the system can refuse instead of guessing. The score is a heuristic over retrieval evidence, so it should be calibrated for the documents being used.",
    questions: ["Can Atharva RAG say I do not know?", "What happens when the evidence is not enough?", "Why would his AI refuse to answer?", "How does the confidence gate work?", "Does Hybrid RAG guess when sources are weak?", "what if the ai does not know", "can it say i dont know"],
  },
];

const fallback = "I can answer questions about Atharva’s education, location, work, projects, skills, availability, and how to connect. I don’t have a verified answer to that question yet.";
const ignored = new Set(["a", "an", "the", "is", "are", "was", "were", "in", "at", "on", "of", "for", "to", "and", "or", "please"]);
const equivalents: Record<string, string> = {
  projects: "project", skills: "skill", roles: "role", jobs: "job", opportunities: "opportunity",
  languages: "language", frameworks: "framework", databases: "database", technologies: "technology",
  documents: "document", answers: "answer", citations: "citation", features: "feature", photos: "photo",
  studying: "study", studies: "study", graduating: "graduate", graduation: "graduate", graduated: "graduate",
  built: "build", builds: "build", building: "build", used: "use", uses: "use", using: "use",
  whats: "what", wheres: "where", whos: "who", u: "you", r: "are", atharvas: "atharva", pls: "please", plz: "please",
};
const indexed = portfolioAnswers.flatMap((entry) => entry.questions.map((question) => ({ entry, words: words(question) })));
const detailOverviews: Record<string, string> = {
  "hybrid-overview": "hybrid-architecture",
  "plealine-overview": "plealine-architecture",
  "image-privacy": "privacy-workflow",
  "skill-connect": "skill-workflow",
  "mumbai-overview": "green-overview-detail",
};
const projectNames: [string, string[]][] = [
  ["hybrid-overview", ["hybrid", "rag"]],
  ["plealine-overview", ["plealine"]],
  ["image-privacy", ["image", "privacy", "shield"]],
  ["image-privacy", ["metascrub"]],
  ["skill-connect", ["skill", "connect"]],
  ["mumbai-overview", ["mumbai", "green", "pulse"]],
];
const overviewWords = new Set(["what", "who", "how", "tell", "me", "more", "about", "explain", "describe", "give", "overview", "project", "do", "does", "work", "briefly", "short", "summary"]);

function words(value: string): Set<string> {
  return new Set(value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/)
    .map((word) => equivalents[word] ?? word).filter((word) => word && !ignored.has(word)));
}

export function answerPortfolioQuestion(question: string): string {
  const exactWords = words(question);
  const exact = indexed.find(({ words: candidate }) => candidate.size === exactWords.size && [...candidate].every((word) => exactWords.has(word)));
  if (exact) return exact.entry.answer;
  const wantsDetail = /\b(in detail|in depth|detailed|deep dive|more about|more details)\b/i.test(question);
  const asked = words(question.replace(/\b(in detail|in depth|detailed|deep dive|more about|more details|briefly|short summary)\b/gi, ""));
  for (const [overviewId, name] of projectNames) {
    if (name.every((word) => asked.has(word)) && [...asked].every((word) => name.includes(word) || overviewWords.has(word))) {
      const id = wantsDetail ? detailOverviews[overviewId] : overviewId;
      return portfolioAnswers.find((entry) => entry.id === id)!.answer;
    }
  }
  let best: Entry | null = null;
  let bestScore = 0;
  for (const candidate of indexed) {
    let common = 0;
    for (const word of candidate.words) if (asked.has(word)) common++;
    const score = common / (asked.size + candidate.words.size - common);
    if (common >= 2 && score >= .75 && score * 100 + common > bestScore) {
      best = candidate.entry;
      bestScore = score * 100 + common;
    }
  }
  const detailedId = best && wantsDetail && detailOverviews[best.id];
  return (detailedId ? portfolioAnswers.find((entry) => entry.id === detailedId) : best)?.answer ?? fallback;
}
