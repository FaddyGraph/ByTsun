/**
 * Mini parser de Markdown da ByTsun.
 *
 * Devolve uma lista de blocos (dados puros) que o Angular desenha com
 * interpolação ({{ }}), escapando HTML automaticamente. Fórmulas matemáticas
 * ($...$ e $$...$$) são separadas como tokens próprios para renderização via KaTeX,
 * mantendo blocos de código e código inline totalmente intactos.
 */

export interface MdInline {
  kind: 'text' | 'bold' | 'code' | 'math';
  text: string;
  display?: boolean;
  children?: MdInline[];
}

export interface MdParagraph {
  type: 'paragraph';
  parts: MdInline[];
}

export interface MdCode {
  type: 'code';
  language: string;
  code: string;
}

export interface MdList {
  type: 'list';
  ordered: boolean;
  items: MdInline[][];
}

export interface MdMath {
  type: 'math';
  formula: string;
}

export type MdBlock = MdParagraph | MdCode | MdList | MdMath;

const FENCE_OPEN = /^\s*```\s*([\w+#.-]*)\s*$/;
const FENCE_CLOSE = /^\s*```\s*$/;
const MATH_BLOCK_SINGLE = /^\s*\$\$(.+?)\$\$\s*$/;
const MATH_BLOCK_FENCE = /^\s*\$\$\s*$/;
const BULLET = /^\s*[-*•]\s+(.+)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.+)$/;
const HEADING = /^\s{0,3}#{1,6}\s+(.+)$/;
const INNER_INLINE = /`([^`\n]+)`|\$\$([^$\n]+?)\$\$|\$([^\s$\n](?:[^$\n]*[^\s$\n])?)\$(?!\d)/g;
const INLINE =
  /`([^`\n]+)`|\$\$([^$\n]+?)\$\$|\$([^\s$\n](?:[^$\n]*[^\s$\n])?)\$(?!\d)|\*\*([^\n]+?)\*\*/g;

function parseBold(boldText: string): MdInline {
  const children: MdInline[] = [];
  let last = 0;

  for (const match of boldText.matchAll(INNER_INLINE)) {
    const start = match.index ?? 0;
    if (start > last) {
      children.push({ kind: 'text', text: boldText.slice(last, start) });
    }
    if (match[1] !== undefined) {
      children.push({ kind: 'code', text: match[1] });
    } else if (match[2] !== undefined) {
      children.push({ kind: 'math', text: match[2].trim(), display: true });
    } else if (match[3] !== undefined) {
      children.push({ kind: 'math', text: match[3] });
    }
    last = start + match[0].length;
  }

  if (children.length === 0) {
    return { kind: 'bold', text: boldText };
  }
  if (last < boldText.length) {
    children.push({ kind: 'text', text: boldText.slice(last) });
  }
  return { kind: 'bold', text: boldText, children };
}

export function parseInline(text: string): MdInline[] {
  const parts: MdInline[] = [];
  let last = 0;

  for (const match of text.matchAll(INLINE)) {
    const start = match.index ?? 0;
    if (start > last) {
      parts.push({ kind: 'text', text: text.slice(last, start) });
    }
    if (match[1] !== undefined) {
      parts.push({ kind: 'code', text: match[1] });
    } else if (match[2] !== undefined) {
      parts.push({ kind: 'math', text: match[2].trim(), display: true });
    } else if (match[3] !== undefined) {
      parts.push({ kind: 'math', text: match[3] });
    } else {
      parts.push(parseBold(match[4] ?? ''));
    }
    last = start + match[0].length;
  }

  if (last < text.length) {
    parts.push({ kind: 'text', text: text.slice(last) });
  }
  return parts;
}

export function parseMarkdown(source: string): MdBlock[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks: MdBlock[] = [];
  let paragraph: string[] = [];
  let i = 0;

  const flushParagraph = (): void => {
    if (paragraph.length > 0) {
      blocks.push({ type: 'paragraph', parts: parseInline(paragraph.join('\n')) });
      paragraph = [];
    }
  };

  while (i < lines.length) {
    const line = lines[i] ?? '';

    // Bloco de código (se faltar o fechamento, vai até o fim do texto)
    const fence = FENCE_OPEN.exec(line);
    if (fence) {
      flushParagraph();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !FENCE_CLOSE.test(lines[i] ?? '')) {
        codeLines.push(lines[i] ?? '');
        i++;
      }
      i++; // pula a linha de fechamento
      blocks.push({ type: 'code', language: fence[1] ?? '', code: codeLines.join('\n') });
      continue;
    }

    // Bloco matemático em linha única: $$ ... $$
    const singleMath = MATH_BLOCK_SINGLE.exec(line);
    if (singleMath) {
      flushParagraph();
      blocks.push({ type: 'math', formula: (singleMath[1] ?? '').trim() });
      i++;
      continue;
    }

    // Bloco matemático multilinha: $$ ... $$
    if (MATH_BLOCK_FENCE.test(line)) {
      flushParagraph();
      const mathLines: string[] = [];
      i++;
      while (i < lines.length && !MATH_BLOCK_FENCE.test(lines[i] ?? '')) {
        mathLines.push(lines[i] ?? '');
        i++;
      }
      i++; // pula a linha de fechamento
      blocks.push({ type: 'math', formula: mathLines.join('\n').trim() });
      continue;
    }

    // Títulos viram um parágrafo em negrito (preservando fórmulas/código internos)
    const heading = HEADING.exec(line);
    if (heading) {
      flushParagraph();
      const headingText = (heading[1] ?? '').trim();
      blocks.push({
        type: 'paragraph',
        parts: [parseBold(headingText)],
      });
      i++;
      continue;
    }

    // Listas (um bloco por sequência de itens do mesmo tipo)
    const isBullet = BULLET.test(line);
    if (isBullet || NUMBERED.test(line)) {
      flushParagraph();
      const pattern = isBullet ? BULLET : NUMBERED;
      const items: MdInline[][] = [];
      while (i < lines.length) {
        const item = pattern.exec(lines[i] ?? '');
        if (!item) {
          break;
        }
        items.push(parseInline(item[1] ?? ''));
        i++;
      }
      blocks.push({ type: 'list', ordered: !isBullet, items });
      continue;
    }

    // Linha em branco separa parágrafos
    if (line.trim() === '') {
      flushParagraph();
      i++;
      continue;
    }

    paragraph.push(line);
    i++;
  }

  flushParagraph();
  return blocks;
}
