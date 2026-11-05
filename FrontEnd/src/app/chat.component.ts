import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoScrollDirective } from './auto-scroll.directive';
import { MessageContentComponent } from './message-content.component';

type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;

  // Metadados visuais/estados futuros
  createdAt?: number;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, MessageContentComponent, AutoScrollDirective],
  templateUrl: './tsunbot.html',
  styleUrls: ['./chat.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatComponent {
  // ✅ Preparado para receber status externamente (sem assumir processamento IA)
  assistantStatus: 'online' | 'typing' = 'online';

  // ✅ Mensagens (base visual). A lógica real será adicionada depois.
  messages: ChatMessage[] = [
    // Mensagens vazias por padrão nesta entrega 1.
    // Adicione mensagens estáticas apenas se quiser validar layout depois.
  ];

  // ✅ Preparado para título/identidade do cabeçalho
  assistantName = 'ByTsun';

  // UI state do input (somente visual/estrutura)
  userInput = '';
  codeInput = '';

  // Helpers para o template
  trackById(_index: number, item: ChatMessage) {
    return item.id;
  }

  getStatusLabel() {
    if (this.assistantStatus === 'typing') return 'Pensando...';
    return 'Online';
  }

  getStatusClass() {
    return this.assistantStatus === 'typing' ? 'isTyping' : 'isOnline';
  }
}
