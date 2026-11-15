import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { switchMap, timer } from 'rxjs';
import { ChatService } from './chat.service';
import { MessageContentComponent } from './message-content.component';
import { AutoScrollDirective } from './auto-scroll.directive';

export interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, MessageContentComponent, AutoScrollDirective],
  templateUrl: './tsunbot.html',
  styleUrl: './chat.component.scss',
})
export class ChatComponent implements OnInit {
  private readonly chatService = inject(ChatService);
  private readonly destroyRef = inject(DestroyRef);

  readonly maxChars = 4000;

  messages = signal<ChatMessage[]>([]);
  userInput = signal('');
  sessionId = signal<string | null>(null);
  carregando = signal(false);
  backendOnline = signal(true);
  erroMensagem = signal<string | null>(null);
  confirmandoNovaConversa = signal(false);

  charCount = computed(() => this.userInput().length);
  isNearLimit = computed(
    () => this.charCount() >= Math.floor(this.maxChars * 0.9) && this.charCount() < this.maxChars,
  );
  isAtLimit = computed(() => this.charCount() >= this.maxChars);
  podeEnviar = computed(
    () =>
      !this.carregando() && this.userInput().trim().length > 0 && this.charCount() <= this.maxChars,
  );

  ngOnInit(): void {
    timer(0, 15000)
      .pipe(
        switchMap(() => this.chatService.verificarSaude()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((online) => this.backendOnline.set(online));
  }

  getStatusLabel(): string {
    if (this.carregando()) {
      return 'Pensando...';
    }
    return this.backendOnline() ? 'Online' : 'Offline';
  }

  onInputChange(value: string): void {
    this.userInput.set(value);
    if (this.erroMensagem()) {
      this.erroMensagem.set(null);
    }
  }

  fecharErro(): void {
    this.erroMensagem.set(null);
  }

  onEnter(event: Event): void {
    const keyEvent = event as KeyboardEvent;
    if (!keyEvent.shiftKey) {
      keyEvent.preventDefault();
      this.enviar();
    }
  }

  enviar(): void {
    if (this.carregando()) {
      return;
    }

    const textoBruto = this.userInput();
    const textoLimpo = textoBruto.trim();

    if (!textoLimpo) {
      return;
    }

    if (textoBruto.length > this.maxChars) {
      this.erroMensagem.set(`O texto excede o limite máximo de ${this.maxChars} caracteres.`);
      return;
    }

    this.erroMensagem.set(null);
    const backupInput = textoBruto;

    this.messages.update((prev) => [
      ...prev,
      {
        id: Date.now(),
        role: 'user',
        content: textoLimpo,
      },
    ]);

    this.userInput.set('');
    this.carregando.set(true);

    this.chatService
      .enviarMensagem({
        texto: textoLimpo,
        sessionId: this.sessionId(),
      })
      .subscribe({
        next: (res) => {
          try {
            this.backendOnline.set(true);
            if (res?.sessionId) {
              this.sessionId.set(res.sessionId);
            }
            const textoResposta = res?.resposta ?? '';
            this.messages.update((prev) => [
              ...prev,
              {
                id: Date.now() + 1,
                role: 'assistant',
                content: textoResposta,
              },
            ]);
          } finally {
            this.carregando.set(false);
          }
        },
        error: (err: Error) => {
          this.carregando.set(false);
          if (err.message.includes('offline') || err.message.includes('conectar')) {
            this.backendOnline.set(false);
          }
          this.messages.update((prev) => prev.slice(0, -1));
          this.userInput.set(backupInput);
          this.erroMensagem.set(err.message);
        },
      });
  }

  solicitarNovaConversa(): void {
    if (this.carregando() || this.messages().length === 0) {
      return;
    }
    this.confirmandoNovaConversa.set(true);
  }

  cancelarNovaConversa(): void {
    this.confirmandoNovaConversa.set(false);
  }

  confirmarNovaConversa(): void {
    this.confirmandoNovaConversa.set(false);

    if (this.carregando()) {
      return;
    }

    this.erroMensagem.set(null);
    const currentSession = this.sessionId();

    if (!currentSession) {
      this.messages.set([]);
      this.userInput.set('');
      return;
    }

    this.carregando.set(true);
    this.chatService.limparHistorico(currentSession).subscribe({
      next: () => {
        this.backendOnline.set(true);
        this.messages.set([]);
        this.sessionId.set(null);
        this.userInput.set('');
        this.carregando.set(false);
      },
      error: (err: Error) => {
        this.carregando.set(false);
        if (err.message.includes('offline') || err.message.includes('conectar')) {
          this.backendOnline.set(false);
        }
        this.erroMensagem.set(err.message);
      },
    });
  }
}
