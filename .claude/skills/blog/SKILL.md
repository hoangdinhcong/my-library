---
name: blog
description: Use when the user wants to write a blog post or article about a topic they've studied — synthesizes knowledge notes, flashcards, and connections into a publishable draft.
argument-hint: <topic>
allowed-tools: Read, Glob, Grep, Write
---

Write a blog post based on the user's knowledge about: $ARGUMENTS

## Steps

1. Read the note at `kb/topics/$ARGUMENTS/article.mdx`
   - If not found, search `kb/topics/*/article.mdx` for matching topics
2. Read flashcards at `kb/topics/$ARGUMENTS/flashcards.md` for key Q&A to address
3. Check `connections` frontmatter for related topics — read those for broader context
4. Write a blog post to `kb/topics/<slug>/<slug>-blog.md`

## Blog Structure

- **Title:** Engaging, clear title
- **Hook:** Why should the reader care? (2-3 sentences)
- **Core Content:** Explain the topic clearly, using your notes as foundation
  - Use analogies to make complex ideas accessible
  - Include code examples where relevant
  - Use diagrams described in text (or suggest where visuals would help)
- **Key Takeaways:** 3-5 bullet points
- **Further Reading:** Link to sources from the knowledge file

## Tone

- Conversational but technically accurate
- Write as someone who genuinely learned this and wants to share
- Avoid jargon without explanation
- Target audience: developers who are curious but not experts in this specific area
