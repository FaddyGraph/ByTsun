import { parseInline, parseMarkdown } from './markdown';

describe('parseInline', () => {
  it('separa texto, negrito e código inline', () => {
    expect(parseInline('Use **módulo** com `%` agora')).toEqual([
      { kind: 'text', text: 'Use ' },
      { kind: 'bold', text: 'módulo' },
      { kind: 'text', text: ' com ' },
      { kind: 'code', text: '%' },
      { kind: 'text', text: ' agora' },
    ]);
  });

  it('reconhece fórmulas matemáticas inline sem confundir com código ou valores monetários', () => {
    expect(parseInline('Um grafo $G = (V, E)$ tem custo $O(V^2)$')).toEqual([
      { kind: 'text', text: 'Um grafo ' },
      { kind: 'math', text: 'G = (V, E)' },
      { kind: 'text', text: ' tem custo ' },
      { kind: 'math', text: 'O(V^2)' },
    ]);

    expect(parseInline('Use `$PATH` e pague $10 ou $20')).toEqual([
      { kind: 'text', text: 'Use ' },
      { kind: 'code', text: '$PATH' },
      { kind: 'text', text: ' e pague $10 ou $20' },
    ]);
  });

  it('mantém texto sem marcação como um único trecho', () => {
    expect(parseInline('Olá, tudo bem?')).toEqual([{ kind: 'text', text: 'Olá, tudo bem?' }]);
  });

  it('não interpreta HTML: devolve como texto puro', () => {
    const html = '<img src=x onerror=alert(1)> & <b>oi</b>';
    expect(parseInline(html)).toEqual([{ kind: 'text', text: html }]);
  });

  it('não trata asteriscos soltos (ASCII art) como negrito', () => {
    const art = '(＾◡＾*) ** ~ *';
    expect(parseInline(art)).toEqual([{ kind: 'text', text: art }]);
  });
});

describe('parseMarkdown', () => {
  it('devolve lista vazia para texto vazio', () => {
    expect(parseMarkdown('')).toEqual([]);
  });

  it('separa parágrafos por linha em branco e preserva quebras de linha', () => {
    const blocks = parseMarkdown('linha 1\nlinha 2\n\nsegundo parágrafo');
    expect(blocks).toHaveLength(2);
    expect(blocks[0]).toEqual({
      type: 'paragraph',
      parts: [{ kind: 'text', text: 'linha 1\nlinha 2' }],
    });
  });

  it('preserva ASCII art com espaços e símbolos', () => {
    const art = '  /\\_/\\\n ( o.o )\n  > ^ <';
    const blocks = parseMarkdown(art);
    expect(blocks).toEqual([{ type: 'paragraph', parts: [{ kind: 'text', text: art }] }]);
  });

  it('reconhece bloco de código com linguagem', () => {
    const blocks = parseMarkdown('Veja:\n```java\nint x = 1;\nreturn x;\n```\nFim');
    expect(blocks).toHaveLength(3);
    expect(blocks[1]).toEqual({ type: 'code', language: 'java', code: 'int x = 1;\nreturn x;' });
  });

  it('aceita bloco de código sem linguagem', () => {
    const blocks = parseMarkdown('```\nabc\n```');
    expect(blocks).toEqual([{ type: 'code', language: '', code: 'abc' }]);
  });

  it('aceita bloco de código sem fechamento', () => {
    const blocks = parseMarkdown('```python\nprint(1)');
    expect(blocks).toEqual([{ type: 'code', language: 'python', code: 'print(1)' }]);
  });

  it('não interpreta Markdown nem LaTeX dentro do bloco de código', () => {
    const blocks = parseMarkdown('```\n**não é negrito** $x^2$ <b>x</b>\n```');
    expect(blocks).toEqual([
      { type: 'code', language: '', code: '**não é negrito** $x^2$ <b>x</b>' },
    ]);
  });

  it('reconhece bloco matemático com $$', () => {
    const blocks = parseMarkdown('Fórmula:\n$$\n\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}\n$$');
    expect(blocks).toEqual([
      { type: 'paragraph', parts: [{ kind: 'text', text: 'Fórmula:' }] },
      { type: 'math', formula: '\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}' },
    ]);
  });

  it('reconhece lista com marcadores', () => {
    const blocks = parseMarkdown('- primeiro\n* segundo **forte**\n- terceiro');
    expect(blocks).toHaveLength(1);
    const list = blocks[0];
    expect(list?.type).toBe('list');
    if (list?.type === 'list') {
      expect(list.ordered).toBe(false);
      expect(list.items).toHaveLength(3);
      expect(list.items[1]).toEqual([
        { kind: 'text', text: 'segundo ' },
        { kind: 'bold', text: 'forte' },
      ]);
    }
  });

  it('reconhece lista numerada', () => {
    const blocks = parseMarkdown('1. a\n2. b');
    expect(blocks).toEqual([
      {
        type: 'list',
        ordered: true,
        items: [[{ kind: 'text', text: 'a' }], [{ kind: 'text', text: 'b' }]],
      },
    ]);
  });

  it('transforma título em parágrafo em negrito', () => {
    expect(parseMarkdown('## Dica')).toEqual([
      { type: 'paragraph', parts: [{ kind: 'bold', text: 'Dica' }] },
    ]);
  });

  it('aceita quebras de linha do Windows (CRLF)', () => {
    expect(parseMarkdown('a\r\n\r\nb')).toHaveLength(2);
  });

  it('mantém caracteres especiais e emojis', () => {
    const text = 'Atenção: ção, ñ, 日本語, 🍰✦ & "aspas" <tag>';
    expect(parseMarkdown(text)).toEqual([{ type: 'paragraph', parts: [{ kind: 'text', text }] }]);
  });

  it('trata texto muito longo como um único parágrafo', () => {
    const longo = 'palavra '.repeat(5000).trim();
    const blocks = parseMarkdown(longo);
    expect(blocks).toHaveLength(1);
  });
});
