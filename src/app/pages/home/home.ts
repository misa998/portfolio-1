import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

interface SocialStat {
  name: string;
  value: string;
  icon: string;          // path to a small icon in public/icons/
  variant: 'dark' | 'light';
  pos: string;           // position class (see SCSS)
}

interface Service {
  title: string;
  text: string;
  link: string;
}

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly stats: SocialStat[] = [
    { name: 'Stack-Overflow', value: '260000', icon: 'icons/stackoverflow.svg', variant: 'dark', pos: 'main' },
    { name: 'GitHub', value: '50000', icon: 'icons/github.svg', variant: 'light', pos: 'left' },
    { name: 'Fiverr', value: '10K', icon: 'icons/fiverr.svg', variant: 'light', pos: 'right' },
  ];

  protected readonly services: Service[] = [
    { title: 'Development', text: 'Maecenas egestas porta elementum. Donec congue pellentesque arcu quis ultricies.', link: '#' },
    { title: 'UI / UX Design', text: 'Donec a metus velit. Morbi in velit odio. Integer rhoncus in lorem vulputate.', link: '#' },
    { title: 'Branding', text: 'Pellentesque scelerisque felis dictum nibh sodales congue. Donec et condimentum.', link: '#' },
  ];
}
