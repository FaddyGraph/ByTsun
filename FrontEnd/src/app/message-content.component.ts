import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  input,
  signal,
} from '@angular/core';
import { parseMarkdown } from './markdown';

interface CopyFeedback {
  index: number;
  ok: boolean;
}

/**
 * Desenha o conteúdo de uma mensagem (Markdown básico) sem usar innerHTML.
 * Tudo passa por interpolação do Angular, que escapa HTML automaticamente.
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
              <strong>{{ part.text }}</strong>
            } @else if (part.kind === 'code') {
              <code class="md-inline-code">{{ part.text }}</code>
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
                    <strong>{{ part.text }}</strong>
                  } @else if (part.kind === 'code') {
                    <code class="md-inline-code">{{ part.text }}</code>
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
                    <strong>{{ part.text }}</strong>
                  } @else if (part.kind === 'code') {
                    <code class="md-inline-code">{{ part.text }}</code>
                  } @else {
                    <span>{{ part.text }}</span>
                  }
                }
              </li>
            }
          </ul>
        }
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
  readonly content = input.required<string>();

  protected readonly blocks = computed(() => parseMarkdown(this.content()));

  private readonly feedback = signal<CopyFeedback | null>(null);
  private timer: ReturnType<typeof setTimeout> | undefined;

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
