import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
  // Listen on the whole document: Escape closes the menu wherever focus is.
  host: {
    '(document:keydown.escape)': 'close()',
  },
})
export class Header {
  protected readonly links = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'services', label: 'SERVICES' },
    { id: 'portfolio', label: 'PORTFOLIO' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'CONTACT' },
  ];

  /** Is the mobile menu open? A signal, so the template updates automatically. */
  protected readonly menuOpen = signal(false);

  protected toggle(): void {
    this.menuOpen.update(open => !open);
  }

  protected close(): void {
    this.menuOpen.set(false);
  }
}
