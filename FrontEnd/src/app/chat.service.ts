import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, TimeoutError, catchError, map, of, throwError, timeout } from 'rxjs';

export interface ChatRequest {
  texto: string;
  sessionId?: string | null;
}

export interface ChatResponse {
  resposta: string;
  sessionId: string;
}

// Contrato de erro vindo do GlobalExceptionHandler do Spring Boot
export interface ApiError {
  status: number;
  error: string;
  message: string;
  timestamp: string;
}
@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/chat';
  private readonly requestTimeoutMs = 30000;

  verificarSaude(): Observable<boolean> {
    return this.http
      .get(`${this.apiUrl}/health`, { observe: 'response', responseType: 'text' })
      .pipe(
        timeout(5000),
        map((res) => res.ok),
        catchError(() => of(false)),
      );
  }

  enviarMensagem(req: ChatRequest): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(this.apiUrl, req).pipe(
      timeout(this.requestTimeoutMs),
      catchError((err) => this.handleError(err)),
    );
  }

  limparHistorico(sessionId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${sessionId}`).pipe(
      timeout(this.requestTimeoutMs),
      catchError((err) => this.handleError(err)),
    );
  }

  private handleError(error: unknown): Observable<never> {
    if (error instanceof TimeoutError) {
      return throwError(
        () =>
          new Error(
            'Tempo esgotado! A ByTsun demorou demais para responder. Tente enviar novamente.',
          ),
      );
    }

    if (error instanceof HttpErrorResponse) {
      const apiMessage = this.extractApiMessage(error);
      if (apiMessage) {
        return throwError(() => new Error(apiMessage));
      }

      const mensagemPorStatus = this.mapStatusToFriendlyMessage(error.status);
      return throwError(() => new Error(mensagemPorStatus));
    }

    return throwError(
      () => new Error('Erro inesperado de comunicação. Tente novamente em instantes.'),
    );
  }

  private extractApiMessage(error: HttpErrorResponse): string | null {
    if (!error.error) {
      return null;
    }

    if (typeof error.error === 'object' && 'message' in error.error) {
      const msg = (error.error as Partial<ApiError>).message;
      return typeof msg === 'string' && msg.trim().length > 0 ? msg : null;
    }

    if (typeof error.error === 'string') {
      try {
        const parsed = JSON.parse(error.error) as Partial<ApiError>;
        return typeof parsed.message === 'string' && parsed.message.trim().length > 0
          ? parsed.message
          : null;
      } catch {
        return null;
      }
    }

    return null;
  }

  private mapStatusToFriendlyMessage(status: number): string {
    switch (status) {
      case 0:
        return 'Não foi possível conectar ao servidor. A ByTsun está offline?';
      case 400:
        return 'Mensagem inválida (400). Verifique o texto digitado e tente novamente.';
      case 401:
      case 403:
        return 'Acesso não autorizado (401/403). Verifique a configuração da chave da API.';
      case 413:
        return 'A mensagem enviada é muito grande (413). Reduza o tamanho do texto e tente novamente.';
      case 429:
        return 'Muitas requisições seguidas (429). Aguarde alguns instantes antes de tentar novamente.';
      case 503:
      case 504:
        return 'O serviço está temporariamente indisponível ou demorou para responder. Tente de novo em breve.';
      default:
        return `Erro inesperado no servidor (HTTP ${status}). Tente novamente.`;
    }
  }
}
