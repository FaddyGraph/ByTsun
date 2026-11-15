import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ChatService } from './chat.service';

const API_URL = 'http://localhost:8080/api/chat';
const TIMEOUT_MS = 30000;
const HEALTH_TIMEOUT_MS = 5000;

/** Corpo de erro no mesmo formato do GlobalExceptionHandler do Spring Boot. */
function erroDoBackend(status: number, error: string, message: string) {
  return { timestamp: '2026-11-09T10:00:00', status, error, message };
}

describe('ChatService', () => {
  let service: ChatService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ChatService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    vi.useRealTimers();
    // Falha o teste se sobrou alguma requisição sem resposta (nada vai para a rede real)
    http.verify();
  });

  /** Captura o Error que a tela receberia. */
  function capturarErro(origem: Promise<unknown>): Promise<Error> {
    return origem.then(
      () => {
        throw new Error('Era esperado um erro');
      },
      (err: unknown) => err as Error,
    );
  }

  /** Envia uma mensagem, responde com o erro HTTP indicado e devolve o Error recebido. */
  function enviarComErro(status: number, statusText: string, corpo: string | object | null) {
    const resultado = capturarErro(firstValueFrom(service.enviarMensagem({ texto: 'oi' })));
    http.expectOne(API_URL).flush(corpo, { status, statusText });
    return resultado;
  }

  describe('enviarMensagem', () => {
    it('faz POST em /api/chat com texto e sessionId e devolve a resposta', async () => {
      const resultado = firstValueFrom(
        service.enviarMensagem({ texto: 'Como funciona uma AVL?', sessionId: 'abc-123' }),
      );

      const req = http.expectOne(API_URL);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ texto: 'Como funciona uma AVL?', sessionId: 'abc-123' });
      req.flush({ resposta: 'Hmpf, presta!', sessionId: 'abc-123' });

      expect(await resultado).toEqual({ resposta: 'Hmpf, presta!', sessionId: 'abc-123' });
    });

    it('na primeira mensagem envia sessionId nulo e recebe o novo sessionId', async () => {
      const resultado = firstValueFrom(service.enviarMensagem({ texto: 'oi', sessionId: null }));

      const req = http.expectOne(API_URL);
      expect(req.request.body).toEqual({ texto: 'oi', sessionId: null });
      req.flush({ resposta: 'Hmph.', sessionId: 'sessao-nova' });

      expect((await resultado).sessionId).toBe('sessao-nova');
    });
  });

  describe('erros com mensagem do backend', () => {
    it('400: mostra a mensagem de validação enviada pelo backend', async () => {
      const msg = 'O texto excede o limite máximo de 4000 caracteres.';
      const erro = await enviarComErro(
        400,
        'Bad Request',
        erroDoBackend(400, 'Validação Falhou (Bad Request)', msg),
      );

      expect(erro).toBeInstanceOf(Error);
      expect(erro.message).toBe(msg);
    });

    it('429: mostra a mensagem de limite de requisições do backend', async () => {
      const msg = 'Baka! Estouramos o limite gratuito. Dá um tempo e tenta de novo.';
      const erro = await enviarComErro(
        429,
        'Too Many Requests',
        erroDoBackend(429, 'Muitas Requisições (Too Many Requests)', msg),
      );

      expect(erro.message).toBe(msg);
    });

    it('503: mostra a mensagem de serviço indisponível do backend', async () => {
      const msg = 'Baka! O servidor está ocupado agora. Dá um tempo e tenta de novo.';
      const erro = await enviarComErro(
        503,
        'Service Unavailable',
        erroDoBackend(503, 'Serviço Indisponível (Service Unavailable)', msg),
      );

      expect(erro.message).toBe(msg);
    });

    it('504: mostra a mensagem de tempo esgotado do backend', async () => {
      const msg = 'Pfff... O Gemini demorou demais. Tente mandar a mensagem de novo!';
      const erro = await enviarComErro(
        504,
        'Gateway Timeout',
        erroDoBackend(504, 'Tempo Esgotado (Gateway Timeout)', msg),
      );

      expect(erro.message).toBe(msg);
    });

    it('lê a mensagem mesmo quando o corpo do erro chega como texto JSON', async () => {
      const corpo = JSON.stringify({ message: 'Texto vazio não vale.' });
      const erro = await enviarComErro(400, 'Bad Request', corpo);

      expect(erro.message).toBe('Texto vazio não vale.');
    });
  });

  describe('erros sem mensagem do backend (mensagem amigável por status)', () => {
    it('400', async () => {
      const erro = await enviarComErro(400, 'Bad Request', null);
      expect(erro.message).toContain('Mensagem inválida');
    });

    it('401/403', async () => {
      const erro = await enviarComErro(401, 'Unauthorized', null);
      expect(erro.message).toContain('não autorizado');
    });

    it('413', async () => {
      const erro = await enviarComErro(413, 'Payload Too Large', null);
      expect(erro.message).toContain('muito grande');
    });

    it('429', async () => {
      const erro = await enviarComErro(429, 'Too Many Requests', null);
      expect(erro.message).toContain('Muitas requisições');
    });

    it('503 com página de erro em HTML', async () => {
      const erro = await enviarComErro(503, 'Service Unavailable', '<html>Bad gateway</html>');
      expect(erro.message).toContain('temporariamente indisponível');
    });

    it('500 mostra o código HTTP', async () => {
      const erro = await enviarComErro(500, 'Internal Server Error', null);
      expect(erro.message).toContain('HTTP 500');
    });

    it('servidor fora do ar (sem resposta)', async () => {
      const resultado = capturarErro(firstValueFrom(service.enviarMensagem({ texto: 'oi' })));
      http.expectOne(API_URL).error(new ProgressEvent('error'));

      expect((await resultado).message).toContain('Não foi possível conectar');
    });
  });

  describe('tempo limite', () => {
    it('avisa "Tempo esgotado" quando a resposta passa de 30 segundos', async () => {
      vi.useFakeTimers();
      const resultado = capturarErro(firstValueFrom(service.enviarMensagem({ texto: 'oi' })));
      http.expectOne(API_URL); // a requisição fica sem resposta

      await vi.advanceTimersByTimeAsync(TIMEOUT_MS + 1);

      expect((await resultado).message).toContain('Tempo esgotado');
    });

    it('não dá timeout se a resposta chegar a tempo', async () => {
      vi.useFakeTimers();
      const resultado = firstValueFrom(service.enviarMensagem({ texto: 'oi' }));
      const req = http.expectOne(API_URL);

      await vi.advanceTimersByTimeAsync(TIMEOUT_MS - 1000);
      req.flush({ resposta: 'ok', sessionId: 's1' });

      expect((await resultado).resposta).toBe('ok');
    });
  });

  describe('limparHistorico', () => {
    it('faz DELETE em /api/chat/{sessionId}', async () => {
      const resultado = firstValueFrom(service.limparHistorico('abc-123'));

      const req = http.expectOne(`${API_URL}/abc-123`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null, { status: 204, statusText: 'No Content' });

      await expect(resultado).resolves.toBeNull();
    });

    it('propaga o erro com mensagem amigável quando o DELETE falha', async () => {
      const resultado = capturarErro(firstValueFrom(service.limparHistorico('abc-123')));
      http.expectOne(`${API_URL}/abc-123`).error(new ProgressEvent('error'));

      expect((await resultado).message).toContain('Não foi possível conectar');
    });
  });

  describe('verificarSaude', () => {
    const requisicaoDeSaude = () =>
      http.expectOne((req) => req.method === 'GET' && req.url.endsWith('/health'));

    it('devolve true quando o backend responde 200', async () => {
      const resultado = firstValueFrom(service.verificarSaude());
      requisicaoDeSaude().flush('OK', { status: 200, statusText: 'OK' });

      expect(await resultado).toBe(true);
    });

    it('devolve false quando o backend responde erro', async () => {
      const resultado = firstValueFrom(service.verificarSaude());
      requisicaoDeSaude().flush('erro', { status: 500, statusText: 'Internal Server Error' });

      expect(await resultado).toBe(false);
    });

    it('devolve false quando o backend não responde em 5 segundos', async () => {
      vi.useFakeTimers();
      const resultado = firstValueFrom(service.verificarSaude());
      requisicaoDeSaude();

      await vi.advanceTimersByTimeAsync(HEALTH_TIMEOUT_MS + 1);

      expect(await resultado).toBe(false);
    });
  });
});
