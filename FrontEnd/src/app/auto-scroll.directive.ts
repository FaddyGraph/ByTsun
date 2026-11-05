import { AfterViewInit, Directive, ElementRef, OnDestroy, inject } from '@angular/core';

/**
 * Rola o elemento até o fim sempre que entra um filho novo
 * (nova mensagem ou indicador "digitando"). Só observa os filhos diretos,
 * então clicar em "Copiar" num código antigo não puxa a tela para baixo.
 */
@Directive({
  selector: '[appAutoScroll]',
})
export class AutoScrollDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer: MutationObserver | undefined;

  ngAfterViewInit(): void {
    this.scrollToBottom();
    this.observer = new MutationObserver(() => this.scrollToBottom());
    this.observer.observe(this.host.nativeElement, { childList: true });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private scrollToBottom(): void {
    const el = this.host.nativeElement;
    el.scrollTop = el.scrollHeight; // a suavização vem do CSS (scroll-behavior)
  }
}
