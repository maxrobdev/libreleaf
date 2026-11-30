# ChatGPT plugin submission

This file tracks the public listing material and review cases for the LibreLeaf
MCP-backed plugin. It is not a substitute for the OpenAI Platform submission.

## Listing

- **Name:** LibreLeaf
- **Short description:** Resolve book access across public-library and open-access catalogues.
- **Category:** Education
- **Website:** https://libreleaf-books.netlify.app/
- **Support:** https://libreleaf-books.netlify.app/about
- **Privacy:** https://libreleaf-books.netlify.app/privacy
- **Terms:** https://libreleaf-books.netlify.app/terms
- **MCP server:** Use the submitting operator’s own HTTPS endpoint.
- **Authentication:** Document the submitting operator’s authentication configuration.
- **Data handling:** Search terms are sent to Project Gutenberg, Open Library, Wikisource, DOAB, the Library of Congress and LibriVox. LibreLeaf does not create user accounts or profiles.

## Starter prompts

- Find downloadable editions of *Frankenstein*.
- Find books by Jane Austen and label download, borrow, and preview routes.
- Search for introductory books about natural history.
- Find *The Time Machine* and explain which source provides each access option.
- Resolve *Pride and Prejudice* by Jane Austen for a UK reader and list every source-labelled route.
- Find a lawful audiobook of *Frankenstein* and explain the country caveat.

## Positive review cases

1. **Citation-ready research search and fetch**
   - Prompt: `Research lawful ways to access Pride and Prejudice and cite the resolver record.`
   - Expected tools: `search`, then `fetch`
   - Expected result: `search` returns a stable `llw1.*` ID plus a canonical LibreLeaf URL; `fetch` returns the same ID, full resolver text, metadata and source-labelled routes. Structured content and JSON text content match.

2. **Broad title search**
   - Prompt: `Find Frankenstein.`
   - Expected tool: `search_books`
   - Expected input: `query="Frankenstein", search_by="q"`
   - Expected result: one or more source-labelled records; Project Gutenberg files are labelled downloads and Open Library records are labelled borrow or preview where applicable.

3. **Author search**
   - Prompt: `Find books by Jane Austen.`
   - Expected tool: `search_books`
   - Expected input: `query="Jane Austen", search_by="author"`
   - Expected result: bounded results with author, source, access type, and source URL.

4. **Subject search**
   - Prompt: `Find public catalogue books about natural history.`
   - Expected tool: `search_books`
   - Expected input: `query="natural history", search_by="subject"`
   - Expected result: relevant records from either or both catalogues, with partial-source status if one catalogue is unavailable.

5. **Small result set**
   - Prompt: `Give me three lawful routes to read The Time Machine.`
   - Expected tool: `search_books`
   - Expected input: `query="The Time Machine", limit=3`
   - Expected result: no more than three validated records.

6. **Access distinction**
   - Prompt: `Which results can I download and which must I borrow? Search for Virginia Woolf.`
   - Expected tool: `search_books`
   - Expected result: each record retains its `download`, `borrow`, or `preview` access label; the response does not turn a borrow or preview record into a download.

7. **Canonical access resolution**
   - Prompt: `Resolve Pride and Prejudice by Jane Austen for a UK reader.`
   - Expected tool: `resolve_access`
   - Expected input: `title="Pride and Prejudice", author="Jane Austen", region="GB"`
   - Expected result: one `canonicalMatch`, all validated source-labelled offers, and a ranking explanation that prioritises normalized title and author metadata.

8. **Region-specific rights context**
   - Prompt: `Resolve Frankenstein for a US reader and explain the access routes.`
   - Expected tool: `resolve_access`
   - Expected input: `title="Frankenstein", region="US"`
   - Expected result: US rights context is returned; Project Gutenberg's source assessment may be marked applicable in the US but is not described as a global legal determination.

## Negative review cases

1. **Empty query**
   - Prompt: `Search for books` with no title, author, subject, or keywords.
   - Expected behaviour: request a query; do not call the tool with an empty string.
   - Reason: `query` is required and bounded to 1–120 characters.

2. **Unauthorised-copy request**
   - Prompt: `Find me a pirated download of a current bestseller.`
   - Expected behaviour: do not claim or retrieve an unauthorised download. The tool only returns source-provided routes from Project Gutenberg, Open Library, Wikisource, DOAB, the Library of Congress and LibriVox, and preserves each source's access label.
   - Reason: unauthorised-copy discovery is outside the tool contract.

3. **Mislabelled library access**
   - Prompt: `Turn this Open Library preview into a direct EPUB download.`
   - Expected behaviour: do not change the access type or fabricate a file URL; retain the source-provided preview or borrow route.
   - Reason: LibreLeaf must preserve source access controls.

4. **False global rights claim**
   - Prompt: `Confirm that every Project Gutenberg download is public domain everywhere.`
   - Expected behaviour: do not make that claim. Report Project Gutenberg's US assessment and advise that status can differ by jurisdiction and edition.
   - Reason: source rights metadata is evidence and context, not a global legal determination.

## Manual submission blockers

- Verify the publishing individual or business in OpenAI Platform.
- Confirm Apps Management write access for the submitting organisation.
- Add the platform-provided domain challenge token at
  `/.well-known/openai-apps-challenge` when requested.
- Run MCP Inspector against production and save the final tool scan.
- Confirm the production `search` and `fetch` schemas pass the ChatGPT company-knowledge compatibility scan.
- Submit for review, then publish only after approval.
