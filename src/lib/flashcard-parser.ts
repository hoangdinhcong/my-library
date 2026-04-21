import type { Flashcard, FlashcardType } from './flashcard-types';

/**
 * Parse flashcards.md content into structured card data.
 * Handles all 5 card types. Cards without Type: default to 'recall'.
 *
 * Expected card format:
 *   ### Card N
 *   - ease: ...
 *   - interval: ...
 *   [Type: multiple-choice]   ← optional, comes before Q/A
 *   [Options:\n- ...\n- ...]  ← optional, type-specific fields
 *   Q: Question text
 *   A: Answer text
 */
export function parseFlashcards(raw: string): Flashcard[] {
  const cards: Flashcard[] = [];
  const cardBlocks = raw.split(/^### Card (\d+)/m).slice(1);

  // cardBlocks alternates: [cardNumber, blockContent, cardNumber, blockContent, ...]
  for (let i = 0; i < cardBlocks.length; i += 2) {
    const cardNumber = parseInt(cardBlocks[i], 10);
    const block = cardBlocks[i + 1];
    if (!block) continue;

    const qMatch = block.match(/^Q:\s*(.+?)$/m);
    // Answer runs until the next card boundary, end-of-string, or a known field heading
    const aMatch = block.match(/^A:\s*([\s\S]+?)(?=\n(?:Type|Options|Correct|Blanks|Pairs):|(?=\n### )|\s*$)/m);
    if (!qMatch || !aMatch) continue;

    const question = qMatch[1].trim();
    const answer = aMatch[1].trim();
    const typeMatch = block.match(/^Type:\s*(.+?)$/m);
    const type = (typeMatch ? typeMatch[1].trim() : 'recall') as FlashcardType;

    switch (type) {
      case 'multiple-choice': {
        const options = parseList(block, 'Options');
        const correctMatch = block.match(/^Correct:\s*(\d+)$/m);
        const correct = correctMatch ? parseInt(correctMatch[1], 10) : 1;
        cards.push({ cardNumber, type, question, answer, options, correct });
        break;
      }
      case 'true-false': {
        const correctMatch = block.match(/^Correct:\s*(true|false)$/mi);
        const correct = correctMatch ? correctMatch[1].toLowerCase() === 'true' : true;
        cards.push({ cardNumber, type, question, answer, correct });
        break;
      }
      case 'fill-blank': {
        const blanks = parseList(block, 'Blanks');
        cards.push({ cardNumber, type, question, answer, blanks });
        break;
      }
      case 'matching': {
        const pairLines = parseList(block, 'Pairs');
        const pairs: [string, string][] = pairLines.map(line => {
          const [left, right] = line.split('->').map(s => s.trim());
          return [left || '', right || ''];
        });
        cards.push({ cardNumber, type, question, answer, pairs });
        break;
      }
      default: {
        cards.push({ cardNumber, type: 'recall', question, answer });
        break;
      }
    }
  }

  return cards;
}

/** Parse a markdown list block like "Options:\n- item1\n- item2" */
function parseList(block: string, field: string): string[] {
  const regex = new RegExp(`^${field}:\\s*\\n((?:- .+\\n?)*)`, 'm');
  const match = block.match(regex);
  if (!match) return [];
  return match[1]
    .split('\n')
    .filter(line => line.startsWith('- '))
    .map(line => line.slice(2).trim());
}
