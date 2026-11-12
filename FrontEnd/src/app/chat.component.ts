import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
  imports: [
    CommonModule,
    FormsModule,
    MessageContentComponent,
    AutoScrollDirective
  ],
  templateUrl: './tsunbot.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent {
  private readonly chatService = inject(ChatService);

  messages = signal<ChatMessage[]>([]);
  userInput = signal('');
  sessionId = signal<string | null>(null);
  carregando = signal(false);

  assistantStatus = computed<'online' | 'typing'>(() =>
    this.carregando() ? 'typing' : 'online'
  );

  getStatusLabel(): string {
    return this.carregando() ? 'Digitando...' : 'Online';
  }

  getStatusClass(): string {
    return this.carregando() ? 'typing' : 'online';
  }

  onEnter(event: Event): void {
    const keyEvent = event as KeyboardEvent;
    if (!keyEvent.shiftKey) {
      keyEvent.preventDefault();
      this.enviar();
    }
  }

  enviar(): void {
    const textoLimpo = this.userInput().trim();

    if (!textoLimpo || this.carregando()) {
      return;
    }

    const backupInput = this.userInput();

    this.messages.update((prev) => [
      ...prev,
      {
        id: Date.now(),
        role: 'user',
        content: textoLimpo
      }
    ]);

    this.userInput.set('');
    this.carregando.set(true);

    this.chatService
      .enviarMensagem({
        texto: textoLimpo,
        sessionId: this.sessionId()
      })
      .subscribe({
        next: (res) => {
          try {
            if (res?.sessionId) {
              this.sessionId.set(res.sessionId);
            }
            const textoResposta = res?.resposta ?? '';
            this.messages.update((prev) => [
              ...prev,
              {
                id: Date.now() + 1,
                role: 'assistant',
                content: textoResposta
              }
            ]);
          } finally {
            this.carregando.set(false);
          }
        },
        error: (err: Error) => {
          this.carregando.set(false);
          this.messages.update((prev) => prev.slice(0, -1));
          this.userInput.set(backupInput);
          setTimeout(() => alert(err.message), 0);
        }
      });
  }

  limparConversa(): void {
    if (this.carregando()) {
      return;
    }

    const currentSession = this.sessionId();
    if (!currentSession) {
      this.messages.set([]);
      return;
    }

    this.carregando.set(true);
    this.chatService.limparHistorico(currentSession).subscribe({
      next: () => {
        this.messages.set([]);
        this.sessionId.set(null);
        this.carregando.set(false);
      },
      error: (err: Error) => {
        this.carregando.set(false);
        setTimeout(() => alert(err.message), 0);
      }
    });
  }
}