---
name: connect
description: Use when the knowledge base has grown and the user wants to discover hidden relationships, missing links, or cross-domain patterns between topics.
context: fork
agent: connection-finder
---

Scan all `kb/topics/*/article.mdx` files and find new connections between topics.

After finding connections, update:
1. The `connections` frontmatter in each connected `article.mdx`
2. The global `kb/topics/connections.html` network graph
