import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly email = 'hello@lorem.com';

  protected readonly socials = [
    { label: 'GITHUB', href: '#' },
    { label: 'STACK OVERFLOW', href: '#' },
    { label: 'FIVERR', href: '#' },
  ];

  // Computed once, so the copyright never goes out of date.
  protected readonly year = new Date().getFullYear();
}
