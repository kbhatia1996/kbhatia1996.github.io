import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should render the hero heading and work links safely', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('Karan');

    el.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]').forEach((a) => {
      expect(a.rel).toContain('noopener');
    });
  });

  it('shows the distributor dashboard without exposing a client or private repository', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const project = fixture.nativeElement.querySelector('article[aria-labelledby="distributor-title"]') as HTMLElement;

    expect(project.textContent).toContain('one medical distribution client and one medical equipment client');
    expect(project.textContent).toContain('ongoing upgrades');
    expect(project.textContent).toContain('Illustrative product flow');
    expect(project.querySelector('a[href*="github.com"]')).toBeNull();
  });
});
