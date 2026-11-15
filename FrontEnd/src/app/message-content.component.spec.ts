import { TestBed } from '@angular/core/testing';
import { MessageContentComponent } from './message-content.component';

function render(content: string): HTMLElement {
  const fixture = TestBed.createComponent(MessageContentComponent);
  fixture.componentRef.setInput('content', content);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('MessageContentComponent', () => {
  beforeEach(async () => {
    sessionStorage.clear();
    localStorage.clear();
    document.body.classList.remove('dark-theme');
    await TestBed.configureTestingModule({
      imports: [MessageContentComponent],
    }).compileComponents();
  });
  afterEach(() => {
    localStorage.clear();
    document.body.classList.remove('dark-theme');
  });

  it('mostra bloco de código em <pre> com botão Copiar', () => {
    const el = render('```java\nint x = 1;\n```');
    expect(el.querySelector('pre')?.textContent).toContain('int x = 1;');
    expect(el.querySelector('.md-copy')?.textContent?.trim()).toBe('Copiar');
    expect(el.querySelector('.md-code-lang')?.textContent).toBe('java');
  });

  it('renderiza negrito, código inline e lista', () => {
    const el = render('Use **módulo** e `%`\n\n- um\n- dois');
    expect(el.querySelector('strong')?.textContent).toBe('módulo');
    expect(el.querySelector('.md-inline-code')?.textContent).toBe('%');
    expect(el.querySelectorAll('li')).toHaveLength(2);
  });

  it('escapa HTML e não cria elementos perigosos', () => {
    const el = render('<script>alert(1)</script> <img src=x onerror=alert(1)>');
    expect(el.querySelector('script')).toBeNull();
    expect(el.querySelector('img')).toBeNull();
    expect(el.textContent).toContain('<script>alert(1)</script>');
  });
});
