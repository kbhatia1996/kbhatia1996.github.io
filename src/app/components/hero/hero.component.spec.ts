import { TestBed } from '@angular/core/testing';
import { HeroComponent } from './hero.component';

describe('HeroComponent reveal', () => {
  it('reveals over a quarter viewport and follows scrolling back on a tall mobile hero', async () => {
    let scrollY = 0;
    const scrollDescriptor = Object.getOwnPropertyDescriptor(window, 'scrollY');
    Object.defineProperty(window, 'scrollY', { configurable: true, get: () => scrollY });

    try {
      const fixture = TestBed.createComponent(HeroComponent);
      fixture.detectChanges();
      const hero = fixture.nativeElement.querySelector('.hero') as HTMLElement;
      const inner = fixture.nativeElement.querySelector('.hero__inner') as HTMLElement;
      const image = fixture.nativeElement.querySelector('.hero__image-reveal') as HTMLElement;
      Object.defineProperty(hero, 'offsetHeight', { value: 1600, configurable: true });
      Object.defineProperty(inner, 'offsetHeight', { value: 1300 });

      const scrollTo = async (position: number) => {
        scrollY = position;
        window.dispatchEvent(new Event('scroll'));
        await new Promise<void>((resolve) => setTimeout(resolve, 50));
      };

      expect(image.style.getPropertyValue('--p')).toBe('0.0000');
      await scrollTo(window.innerHeight * 0.125);
      expect(image.style.getPropertyValue('--p')).toBe('0.5000');
      await scrollTo(window.innerHeight * 0.25);
      expect(image.style.getPropertyValue('--p')).toBe('1.0000');
      await scrollTo(0);
      expect(image.style.getPropertyValue('--p')).toBe('0.0000');

      Object.defineProperty(hero, 'offsetHeight', { value: 1300 });
      await scrollTo(window.innerHeight * 0.125);
      expect(hero.style.getPropertyValue('--t')).toBe('0.5000');
      fixture.destroy();
    } finally {
      if (scrollDescriptor) Object.defineProperty(window, 'scrollY', scrollDescriptor);
    }
  });
});
