import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError, Observable } from 'rxjs';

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

export interface Mensagem {
    remetente: 'aluno' | 'bytsun';
    texto: string;
}

@Injectable({ providedIn: 'root' })
export class ChatService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:8080/api/chat'; // Idealmente mover para environment.ts

    enviarMensagem(req: ChatRequest): Observable<ChatResponse> {
        return this.http.post<ChatResponse>(this.apiUrl, req).pipe(
            catchError(this.handleError)
        );
    }

    limparHistorico(sessionId: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${sessionId}`).pipe(
            catchError(this.handleError)
        );
    }

    private handleError(error: HttpErrorResponse) {
        let mensagemErro = 'Erro de conexão com o servidor. A ByTsun está offline?';

        if (error.error && error.error.message) {
            // Captura a 'message' validada pelo GlobalExceptionHandler do Spring
            mensagemErro = (error.error as ApiError).message;
        }

        return throwError(() => new Error(mensagemErro));
    }
}