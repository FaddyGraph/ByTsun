import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { renderToString } from 'katex';
import { parseMarkdown } from './markdown';

interface CopyFeedback {
  index: number;
  ok: boolean;
}

/**
 * Desenha o conteúdo de uma mensagem (Markdown básico + KaTeX).
 * Texto, negrito e código passam por interpolação ({{ }}), que escapa HTML.
 * Apenas fórmulas matemáticas usam KaTeX com trust: false.
 */
@Component({
  selector: 'app-message-content',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './message-content.component.scss',
  template: `
    @for (block of blocks(); track $index) {
      @if (block.type === 'paragraph') {
        <p class="md-block md-paragraph">
          @for (part of block.parts; track $index) {
            @if (part.kind === 'bold') {
              @if (part.children) {
                <strong>
                  @for (child of part.children; track $index) {
                    @if (child.kind === 'code') {
                      <code class="md-inline-code">{{ child.text }}</code>
                    } @else if (child.kind === 'math') {
                      <span
                        class="md-math-inline"
                        [innerHTML]="renderMath(child.text, !!child.display)"
                      ></span>
                    } @else {
                      <span>{{ child.text }}</span>
                    }
                  }
                </strong>
              } @else {
                <strong>{{ part.text }}</strong>
              }
            } @else if (part.kind === 'code') {
              <code class="md-inline-code">{{ part.text }}</code>
            } @else if (part.kind === 'math') {
              <span
                class="md-math-inline"
                [innerHTML]="renderMath(part.text, !!part.display)"
              ></span>
            } @else {
              <span>{{ part.text }}</span>
            }
          }
        </p>
      } @else if (block.type === 'list') {
        @if (block.ordered) {
          <ol class="md-block md-list">
            @for (item of block.items; track $index) {
              <li>
                @for (part of item; track $index) {
                  @if (part.kind === 'bold') {
                    @if (part.children) {
                      <strong>
                        @for (child of part.children; track $index) {
                          @if (child.kind === 'code') {
                            <code class="md-inline-code">{{ child.text }}</code>
                          } @else if (child.kind === 'math') {
                            <span
                              class="md-math-inline"
                              [innerHTML]="renderMath(child.text, !!child.display)"
                            ></span>
                          } @else {
                            <span>{{ child.text }}</span>
                          }
                        }
                      </strong>
                    } @else {
                      <strong>{{ part.text }}</strong>
                    }
                  } @else if (part.kind === 'code') {
                    <code class="md-inline-code">{{ part.text }}</code>
                  } @else if (part.kind === 'math') {
                    <span
                      class="md-math-inline"
                      [innerHTML]="renderMath(part.text, !!part.display)"
                    ></span>
                  } @else {
                    <span>{{ part.text }}</span>
                  }
                }
              </li>
            }
          </ol>
        } @else {
          <ul class="md-block md-list">
            @for (item of block.items; track $index) {
              <li>
                @for (part of item; track $index) {
                  @if (part.kind === 'bold') {
                    @if (part.children) {
                      <strong>
                        @for (child of part.children; track $index) {
                          @if (child.kind === 'code') {
                            <code class="md-inline-code">{{ child.text }}</code>
                          } @else if (child.kind === 'math') {
                            <span
                              class="md-math-inline"
                              [innerHTML]="renderMath(child.text, !!child.display)"
                            ></span>
                          } @else {
                            <span>{{ child.text }}</span>
                          }
                        }
                      </strong>
                    } @else {
                      <strong>{{ part.text }}</strong>
                    }
                  } @else if (part.kind === 'code') {
                    <code class="md-inline-code">{{ part.text }}</code>
                  } @else if (part.kind === 'math') {
                    <span
                      class="md-math-inline"
                      [innerHTML]="renderMath(part.text, !!part.display)"
                    ></span>
                  } @else {
                    <span>{{ part.text }}</span>
                  }
                }
              </li>
            }
          </ul>
        }
      } @else if (block.type === 'math') {
        <div class="md-block md-math-block" [innerHTML]="renderMath(block.formula, true)"></div>
      } @else if (block.type === 'code') {
        <div class="md-block md-code">
          <div class="md-code-header">
            <span class="md-code-lang">{{ block.language || 'código' }}</span>
            <button type="button" class="md-copy" (click)="copy(block.code, $index)">
              {{ copyLabel($index) }}
            </button>
          </div>
          <pre tabindex="0"><code>{{ block.code }}</code></pre>
        </div>
      }
    }
  `,
})
export class MessageContentComponent implements OnDestroy {
  private readonly sanitizer = inject(DomSanitizer);

  readonly content = input.required<string>();

  protected readonly blocks = computed(() => parseMarkdown(this.content()));

  private readonly feedback = signal<CopyFeedback | null>(null);
  private timer: ReturnType<typeof setTimeout> | undefined;

  protected renderMath(formula: string, displayMode = false): SafeHtml {
    const html = renderToString(formula, {
      displayMode,
      throwOnError: false,
      trust: false,
    });
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  protected copyLabel(index: number): string {
    const current = this.feedback();
    if (current?.index !== index) {
      return 'Copiar';
    }
    return current.ok ? 'Copiado!' : 'Não foi possível copiar';
  }

  protected async copy(code: string, index: number): Promise<void> {
    const ok = await this.writeToClipboard(code);
    this.feedback.set({ index, ok });

    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.feedback.set(null), 2000);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }

  private async writeToClipboard(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // segue para o plano B abaixo
    }

    // Plano B para páginas sem HTTPS (ex.: acesso pela rede local)
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}
