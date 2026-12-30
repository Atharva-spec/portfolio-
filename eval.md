# Portfolio Evaluation

## Review scope

This review combines two independent evaluations: a content and hiring review, and a UX, accessibility, and frontend review. The agents discussed their findings and reached a shared conclusion. Fresh filesystem reads were blocked during this review, so the assessment uses the latest source excerpts and screenshots available in the conversation. It should be treated as a snapshot review until the current deployed build is checked again.

## Shared conclusion

The visual concept and Next.js foundation are worth keeping. A framework migration or complete visual rebuild is not needed. The fundamental improvement is information hierarchy: establish who Atharva is, show evidence for Hybrid RAG and plealine, then invite visitors to explore the other projects and Ask experience.

The intended story is strong: Hybrid RAG is the framework, and plealine shows that the framework can be applied in a collaborative product. The current portfolio communicates that story, but visitors have to discover it through the floating labels.

## Highest priority improvements

### 1. Make the opening message explicit

The landing view currently identifies Atharva as a software engineer but makes visitors explore before they understand the specialization. Add one concise positioning sentence such as: “I’m Atharva, a Computer Engineering student building retrieval systems and practical AI products.” Add a clear path to the featured work.

### 2. Turn Hybrid RAG into an evidence-led case study

The current project copy explains the mechanism and stack, but it does not yet show enough proof. Add:

- one real question and answer;
- the retrieved passages and citations supporting the answer;
- one compact architecture diagram;
- the reason for using hybrid search, fusion, and reranking;
- Atharva’s specific ownership;
- one reproducible result and one known limitation;
- a case where the system correctly declines to answer.

Measured evaluation and latency numbers would strengthen the case study after they are actually measured. They are not a prerequisite for the first improvement.

### 3. Make plealine prove collaboration

The current attribution correctly separates document retrieval from the collaborator’s voice assistant. Add the integration story: what Atharva owned, what interface connected the systems, which decisions were made together, and what is currently implemented. This demonstrates collaboration through work details rather than through the label alone.

### 4. Rebalance the project hierarchy

Hybrid RAG and plealine should be the two featured case studies because they carry the portfolio’s main story. Keep Image Privacy Shield, Skill Connect, and Mumbai Green Pulse accessible, but give them shorter summaries and optional deeper details. The current sections give all five projects similar visual weight and repeat summary, detail, and mechanism text. Replace repetition with artifacts, proof, decisions, and limitations.

### 5. Clarify the Ask experience before public launch

The current chat uses keyword-based demoAnswer replies. Its demo label is honest once opened, but the large Ask control can make the feature look like the finished RAG product. Either make the preview status visible before opening, or connect the Ask experience to the real Hybrid RAG before presenting it as the main demonstration. A working RAG is not required to publish a strong portfolio when the case studies provide evidence.

## Experience and skills

The Reasoning Company entry is too general. Add the role, dates, features Atharva implemented, collaboration process, and a verified result. Do not invent metrics.

The Skills section is useful, but a large tag list is weaker than skills tied to outcomes. Connect each major skill to a project or case-study decision. Verify Skill Connect’s product name, actual features, stack, and contribution before making more specific claims.

Add a discreet résumé link and a clear contact invitation. Keep the visible contact labels generic as requested: Email, LinkedIn, and GitHub.

## UX and accessibility issues to fix

- Add a meaningful visible <h1> and put the core portfolio sections inside one main content landmark. The current snapshot has the floating field in <main> while the portfolio sections render outside it.
- After diveDeeper() closes a dialog and scrolls to a section, move keyboard focus to that destination heading or section. Scrolling alone does not move focus.
- Give the chat conversation a log/live region and announce new replies to screen readers.
- Preserve the conversation when the Ask panel closes, or provide an explicit reset instead of clearing every message on each open.
- Add visible dock labels, especially for touch users. Accessible names exist, but the symbols for Experience and Skills are not self-explanatory to every sighted visitor.
- Test the seven-item dock, keyboard opening behavior, chat viewport, and topic layout on real phone widths.
- Reconsider continuous moving labels because they can interfere with reading and clicking. Reduced-motion support exists; a settled entrance animation or a discreet motion setting would improve usability.
- Reduce oversized case-study headings and excess vertical space where the section repeats existing copy.
- Check page metadata and social previews before deployment.

## Recommended sequence

1. Add the positioning sentence and featured-work path.
2. Build the Hybrid RAG evidence block.
3. Expand plealine ownership and integration details.
4. Compact the remaining project sections.
5. Fix heading structure, focus handling, chat announcements, and conversation continuity.
6. Decide whether Ask remains a clearly labeled preview or becomes the connected Hybrid RAG demo.
7. Test desktop and mobile behavior, metadata, links, and the final deployment build.

## Decision

No fundamental architecture or visual redesign is needed. Keep the floating field, dock, theme system, scrolling sections, and Next.js foundation. The next phase should improve proof, hierarchy, and interaction quality rather than add more visual effects.