import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { ChatComponent } from './chat.component';
import { ChatService } from './chat.service';

describe('ChatComponent', () => {
  const enviarMensagem = vi.fn();
  const limparHistorico = vi.fn();
  const verificarSaude = vi.fn();
  let fixture: ComponentFixture<ChatComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    sessionStorage.clear();
    localStorage.clear();
    document.body.classList.remove('dark-theme');
    enviarMensagem.mockReset();
    limparHistorico.mockReset();
    verificarSaude.mockReset();
    verificarSaude.mockReturnValue(of(true));

    await TestBed.configureTestingModule({
      imports: [ChatComponent],
      providers: [
        { provide: ChatService, useValue: { enviarMensagem, limparHistorico, verificarSaude } },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    sessionStorage.clear();
    localStorage.clear();
    document.body.classList.remove('dark-theme');
  });

  async function iniciar(): Promise<void> {
    fixture = TestBed.createComponent(ChatComponent);
    el = fixture.nativeElement as HTMLElement;
    await atualizar();
  }

  const textarea = () => el.querySelector<HTMLTextAreaElement>('#userText')!;
  const botaoEnviar = () => el.querySelector<HTMLButtonElement>('.btn-send')!;
  const botaoNovaConversa = () => el.querySelector<HTMLButtonElement>('.btn-clear')!;
  const banner = () => el.querySelector('.error-banner');
  const disclaimer = () => el.querySelector('.ai-disclaimer');
  const statusPill = () => el.querySelector('.status-pill')!;
  const contador = () => el.querySelector('.char-counter')!;

  async function atualizar(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
  }

  async function digitar(valor: string): Promise<void> {
    textarea().value = valor;
    textarea().dispatchEvent(new Event('input'));
    await atualizar();
  }

  async function enviarTexto(valor: string): Promise<void> {
    await digitar(valor);
    botaoEnviar().click();
    await atualizar();
  }

  describe('aviso fixo e boas-vindas inicial', () => {
    it('exibe aviso fixo de que a IA pode errar e a ByTsun não entrega solução pronta', async () => {
      await iniciar();

      expect(disclaimer()).not.toBeNull();
      expect(disclaimer()?.textContent).toContain('A IA pode errar');
      expect(disclaimer()?.textContent).toContain('ByTsun não entrega solução pronta');
    });

    it('exibe mensagem de boas-vindas inicial da ByTsun na tela vazia', async () => {
      await iniciar();

      const emptyState = el.querySelector('.empty-state');
      expect(emptyState).not.toBeNull();
      expect(emptyState?.textContent).toContain('ByTsun');
      expect(emptyState?.textContent).toContain('passo a passo');
      expect(el.querySelector('.session-restored-banner')).toBeNull();
    });
  });

  describe('envio de mensagem', () => {
    it('mostra a mensagem do aluno e a resposta da ByTsun', async () => {
      enviarMensagem.mockReturnValue(of({ resposta: 'Hmpf, presta atenção!', sessionId: 's1' }));
      await iniciar();

      await enviarTexto('Como funciona uma AVL?');

      expect(enviarMensagem).toHaveBeenCalledTimes(1);
      expect(el.querySelector('.fromUser')?.textContent).toContain('Como funciona uma AVL?');
      expect(el.querySelector('.fromAssistant')?.textContent).toContain('Hmpf, presta atenção!');
      expect(el.querySelector('.empty-state')).toBeNull();
      expect(textarea().value).toBe('');
    });

    it('envia o texto sem espaços nas pontas e sem sessionId na primeira vez', async () => {
      enviarMensagem.mockReturnValue(of({ resposta: 'ok', sessionId: 's1' }));
      await iniciar();

      await enviarTexto('   oi   ');

      expect(enviarMensagem).toHaveBeenCalledWith({ texto: 'oi', sessionId: null });
    });

    it('guarda o sessionId da resposta e o reenvia na mensagem seguinte', async () => {
      enviarMensagem
        .mockReturnValueOnce(of({ resposta: 'r1', sessionId: 'sessao-abc' }))
        .mockReturnValueOnce(of({ resposta: 'r2', sessionId: 'sessao-abc' }));
      await iniciar();

      await enviarTexto('primeira');
      await enviarTexto('segunda');

      expect(enviarMensagem).toHaveBeenNthCalledWith(2, {
        texto: 'segunda',
        sessionId: 'sessao-abc',
      });
      expect(el.querySelectorAll('.message')).toHaveLength(4);
    });

    it('não envia mensagem vazia ou só com espaços', async () => {
      await iniciar();
      await digitar('   ');

      expect(botaoEnviar().disabled).toBe(true);
      fixture.componentInstance.enviar();
      expect(enviarMensagem).not.toHaveBeenCalled();
    });

    it('envia com Enter e não envia com Shift+Enter', async () => {
      enviarMensagem.mockReturnValue(of({ resposta: 'ok', sessionId: 's1' }));
      await iniciar();
      await digitar('oi');

      textarea().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true }));
      expect(enviarMensagem).not.toHaveBeenCalled();

      textarea().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      expect(enviarMensagem).toHaveBeenCalledTimes(1);
    });
  });

  describe('persistência e retomada de sessão (sessionStorage)', () => {
    it('salva o sessionId no sessionStorage na primeira resposta e envia nas seguintes', async () => {
      enviarMensagem
        .mockReturnValueOnce(of({ resposta: 'r1', sessionId: 'sessao-tab-1' }))
        .mockReturnValueOnce(of({ resposta: 'r2', sessionId: 'sessao-tab-1' }));
      await iniciar();

      await enviarTexto('oi');
      expect(sessionStorage.getItem('bytsun_session_id')).toBe('sessao-tab-1');

      await enviarTexto('continuando');
      expect(enviarMensagem).toHaveBeenLastCalledWith({
        texto: 'continuando',
        sessionId: 'sessao-tab-1',
      });
    });

    it('retoma a sessão salva ao recarregar a página e avisa claramente o usuário', async () => {
      sessionStorage.setItem('bytsun_session_id', 'sessao-recarregada');
      enviarMensagem.mockReturnValue(of({ resposta: 'lembrei!', sessionId: 'sessao-recarregada' }));

      await iniciar();

      const bannerRetomada = el.querySelector('.session-restored-banner');
      expect(bannerRetomada).not.toBeNull();
      expect(bannerRetomada?.textContent).toContain('Sessão anterior retomada');
      expect(botaoNovaConversa().disabled).toBe(false);

      await enviarTexto('nova dúvida na mesma sessão');
      expect(enviarMensagem).toHaveBeenCalledWith({
        texto: 'nova dúvida na mesma sessão',
        sessionId: 'sessao-recarregada',
      });
      expect(el.querySelector('.session-restored-banner')).toBeNull();
    });

    it('permite começar uma nova sessão limpa a partir do estado recarregado', async () => {
      sessionStorage.setItem('bytsun_session_id', 'sessao-antiga');
      limparHistorico.mockReturnValue(of(undefined));
      enviarMensagem.mockReturnValue(of({ resposta: 'nova', sessionId: 'sessao-nova' }));

      await iniciar();
      el.querySelector<HTMLButtonElement>('.btn-new-session-inline')!.click();
      await atualizar();

      expect(limparHistorico).toHaveBeenCalledWith('sessao-antiga');
      expect(sessionStorage.getItem('bytsun_session_id')).toBeNull();
      expect(el.querySelector('.session-restored-banner')).toBeNull();

      await enviarTexto('começando do zero');
      expect(enviarMensagem).toHaveBeenCalledWith({
        texto: 'começando do zero',
        sessionId: null,
      });
    });
  });

  describe('limite de caracteres', () => {
    it('mostra o contador de caracteres', async () => {
      await iniciar();
      expect(contador().textContent).toContain('0 / 4000');

      await digitar('abc');
      expect(contador().textContent).toContain('3 / 4000');
    });

    it('avisa que está perto do limite a partir de 90%', async () => {
      await iniciar();

      await digitar('a'.repeat(3600));

      expect(contador().classList).toContain('near-limit');
      expect(contador().classList).not.toContain('at-limit');
    });

    it('bloqueia o envio acima de 4000 caracteres e mostra o aviso', async () => {
      await iniciar();

      await digitar('a'.repeat(4001));
      expect(contador().classList).toContain('at-limit');
      expect(botaoEnviar().disabled).toBe(true);

      fixture.componentInstance.enviar();
      await atualizar();

      expect(enviarMensagem).not.toHaveBeenCalled();
      expect(banner()?.textContent).toContain('limite máximo de 4000');
    });
  });

  describe('durante o carregamento', () => {
    it('bloqueia o campo e o botão, mostra "Pensando..." e ignora duplo envio', async () => {
      const resposta = new Subject<{ resposta: string; sessionId: string }>();
      enviarMensagem.mockReturnValue(resposta);
      await iniciar();

      await enviarTexto('Primeira');

      expect(textarea().disabled).toBe(true);
      expect(botaoEnviar().disabled).toBe(true);
      expect(botaoEnviar().textContent).toContain('Pensando...');
      expect(el.querySelector('.typing-text')?.textContent).toContain('Pensando...');
      expect(statusPill().textContent).toContain('Pensando...');
      expect(botaoNovaConversa().disabled).toBe(true);

      fixture.componentInstance.enviar();
      expect(enviarMensagem).toHaveBeenCalledTimes(1);

      resposta.next({ resposta: 'Pronto', sessionId: 's1' });
      resposta.complete();
      await atualizar();

      expect(textarea().disabled).toBe(false);
      expect(el.querySelector('.typing-text')).toBeNull();
      expect(statusPill().textContent).toContain('Online');
      expect(el.querySelector('.fromAssistant')?.textContent).toContain('Pronto');
    });
  });

  describe('erro do backend', () => {
    it('mostra o aviso na tela, desfaz a mensagem e devolve o texto ao campo', async () => {
      enviarMensagem.mockReturnValue(
        throwError(() => new Error('Baka! O servidor está ocupado agora.')),
      );
      await iniciar();

      await enviarTexto('Minha pergunta');

      expect(banner()?.textContent).toContain('Baka! O servidor está ocupado agora.');
      expect(banner()?.getAttribute('role')).toBe('alert');
      expect(el.querySelectorAll('.message')).toHaveLength(0);
      expect(el.querySelector('.empty-state')).not.toBeNull();
      expect(textarea().value).toBe('Minha pergunta');
      expect(textarea().disabled).toBe(false);
      expect(el.querySelector('.typing-text')).toBeNull();
    });

    it('fecha o aviso no botão ✕', async () => {
      enviarMensagem.mockReturnValue(throwError(() => new Error('falhou')));
      await iniciar();
      await enviarTexto('Pergunta');
      expect(banner()).not.toBeNull();

      el.querySelector<HTMLButtonElement>('.error-close')!.click();
      await atualizar();

      expect(banner()).toBeNull();
    });

    it('esconde o aviso quando o aluno volta a digitar', async () => {
      enviarMensagem.mockReturnValue(throwError(() => new Error('falhou')));
      await iniciar();
      await enviarTexto('Pergunta');
      expect(banner()).not.toBeNull();

      await digitar('Pergunta corrigida');

      expect(banner()).toBeNull();
    });

    it('permite tentar de novo depois do erro', async () => {
      enviarMensagem
        .mockReturnValueOnce(throwError(() => new Error('falhou')))
        .mockReturnValueOnce(of({ resposta: 'Agora foi', sessionId: 's1' }));
      await iniciar();
      await enviarTexto('Pergunta');

      botaoEnviar().click();
      await atualizar();

      expect(enviarMensagem).toHaveBeenCalledTimes(2);
      expect(el.querySelector('.fromAssistant')?.textContent).toContain('Agora foi');
      expect(banner()).toBeNull();
    });
  });

  describe('estado do backend (Online/Offline)', () => {
    it('mostra Online quando a verificação de saúde responde bem', async () => {
      await iniciar();
      expect(statusPill().textContent).toContain('Online');
      expect(statusPill().classList).not.toContain('offline');
    });

    it('mostra Offline quando a verificação de saúde falha', async () => {
      verificarSaude.mockReturnValue(of(false));
      await iniciar();
      await vi.waitFor(() => {
        fixture.detectChanges();
        expect(statusPill().textContent).toContain('Offline');
      });

      expect(statusPill().classList).toContain('offline');
    });

    it('passa para Offline quando um envio falha por falta de conexão', async () => {
      enviarMensagem.mockReturnValue(
        throwError(() => new Error('Sem conexão: a ByTsun está offline?')),
      );
      await iniciar();
      await vi.waitFor(() => expect(verificarSaude).toHaveBeenCalled());

      await enviarTexto('Pergunta');

      expect(statusPill().textContent).toContain('Offline');
    });
  });

  describe('nova conversa (limpar histórico com confirmação)', () => {
    it('fica desabilitado quando não há mensagens nem sessão salva', async () => {
      await iniciar();
      expect(botaoNovaConversa().disabled).toBe(true);
      expect(botaoNovaConversa().textContent).toContain('Nova conversa');
    });

    it('pede confirmação ao clicar e mantém a conversa e o sessionStorage se cancelar', async () => {
      enviarMensagem.mockReturnValue(of({ resposta: 'r1', sessionId: 'sessao-abc' }));
      await iniciar();
      await enviarTexto('pergunta');

      botaoNovaConversa().click();
      await atualizar();

      expect(el.querySelector('.confirm-backdrop')).not.toBeNull();
      expect(limparHistorico).not.toHaveBeenCalled();

      el.querySelector<HTMLButtonElement>('.btn-cancel-confirm')!.click();
      await atualizar();

      expect(el.querySelector('.confirm-backdrop')).toBeNull();
      expect(limparHistorico).not.toHaveBeenCalled();
      expect(sessionStorage.getItem('bytsun_session_id')).toBe('sessao-abc');
      expect(el.querySelectorAll('.message')).toHaveLength(2);
    });

    it('apaga a sessão no backend e no sessionStorage ao confirmar, limpa a tela e zera o sessionId', async () => {
      enviarMensagem
        .mockReturnValueOnce(of({ resposta: 'r1', sessionId: 'sessao-abc' }))
        .mockReturnValueOnce(of({ resposta: 'r2', sessionId: 'sessao-nova' }));
      limparHistorico.mockReturnValue(of(undefined));
      await iniciar();
      await enviarTexto('pergunta');
      expect(sessionStorage.getItem('bytsun_session_id')).toBe('sessao-abc');

      botaoNovaConversa().click();
      await atualizar();

      el.querySelector<HTMLButtonElement>('.btn-confirm-clear')!.click();
      await atualizar();

      expect(limparHistorico).toHaveBeenCalledWith('sessao-abc');
      expect(sessionStorage.getItem('bytsun_session_id')).toBeNull();
      expect(el.querySelectorAll('.message')).toHaveLength(0);
      expect(el.querySelector('.empty-state')).not.toBeNull();

      await enviarTexto('outra pergunta');
      expect(enviarMensagem).toHaveBeenLastCalledWith({
        texto: 'outra pergunta',
        sessionId: null,
      });
    });

    it('mantém a conversa e o sessionStorage se o backend falhar ao limpar', async () => {
      enviarMensagem.mockReturnValue(of({ resposta: 'r1', sessionId: 'sessao-abc' }));
      limparHistorico.mockReturnValue(throwError(() => new Error('Erro ao limpar')));
      await iniciar();
      await enviarTexto('pergunta');

      botaoNovaConversa().click();
      await atualizar();

      el.querySelector<HTMLButtonElement>('.btn-confirm-clear')!.click();
      await atualizar();

      expect(banner()?.textContent).toContain('Erro ao limpar');
      expect(sessionStorage.getItem('bytsun_session_id')).toBe('sessao-abc');
      expect(el.querySelectorAll('.message')).toHaveLength(2);
      expect(botaoNovaConversa().disabled).toBe(false);
    });
  });

  describe('modo escuro', () => {
    it('inicia no tema claro por padrão e alterna para escuro ao clicar no botão', async () => {
      await iniciar();

      const shell = el.querySelector('.chat-shell')!;
      const botaoTema = el.querySelector<HTMLButtonElement>('.btn-theme')!;

      expect(shell.classList).not.toContain('dark-theme');
      expect(document.body.classList).not.toContain('dark-theme');
      expect(botaoTema.textContent).toContain('Escuro');

      botaoTema.click();
      await atualizar();

      expect(shell.classList).toContain('dark-theme');
      expect(document.body.classList).toContain('dark-theme');
      expect(botaoTema.textContent).toContain('Claro');
      expect(localStorage.getItem('bytsun_dark_mode')).toBe('true');

      botaoTema.click();
      await atualizar();

      expect(shell.classList).not.toContain('dark-theme');
      expect(document.body.classList).not.toContain('dark-theme');
      expect(localStorage.getItem('bytsun_dark_mode')).toBe('false');
    });

    it('restaura o modo escuro salvo no localStorage ao iniciar', async () => {
      localStorage.setItem('bytsun_dark_mode', 'true');
      await iniciar();

      expect(el.querySelector('.chat-shell')?.classList).toContain('dark-theme');
      expect(document.body.classList).toContain('dark-theme');
    });
  });
});
