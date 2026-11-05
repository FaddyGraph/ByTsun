/**
 * Mini parser de Markdown da ByTsun.
 *
 * Ele NÃO gera HTML. Devolve uma lista de blocos (dados puros) que o Angular
 * desenha com interpolação ({{ }}), que escapa qualquer HTML automaticamente.
 * Por isso não existe innerHTML nem risco de XSS. Links não são suportados
 * de propósito (evita URLs `javascript:`).
 *
 * Suporta: parágrafos, listas (com marcador e numeradas), blocos de código
 * (```linguagem), negrito (**texto**), código inline (`texto`) e títulos (#),
 * que viram texto em negrito.
 */

export interface MdInline {
  kind: 'text' | 'bold' | 'code';
  text: string;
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

export type MdBlock = MdParagraph | MdCode | MdList;

const FENCE_OPEN = /^\s*```\s*([\w+#.-]*)\s*$/;
const FENCE_CLOSE = /^\s*```\s*$/;
const BULLET = /^\s*[-*•]\s+(.+)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.+)$/;
const HEADING = /^\s{0,3}#{1,6}\s+(.+)$/;
const INLINE = /`([^`\n]+)`|\*\*([^\n]+?)\*\*/g;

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
    } else {
      parts.push({ kind: 'bold', text: match[2] ?? '' });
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

    // Títulos viram um parágrafo em negrito
    const heading = HEADING.exec(line);
    if (heading) {
      flushParagraph();
      blocks.push({
        type: 'paragraph',
        parts: [{ kind: 'bold', text: (heading[1] ?? '').trim() }],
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
