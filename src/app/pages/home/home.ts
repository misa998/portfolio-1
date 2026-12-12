import { Component, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';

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

interface ContactInfo {
  label: string;
  value: string;
  href: string;
}

@Component({
  imports: [NgOptimizedImage, ReactiveFormsModule],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {

  // nonNullable: reset() puts '' / false back instead of null
  protected readonly profileForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    messageBox: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] }),
    consent: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
  });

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

  protected readonly contacts: ContactInfo[] = [
    { label: 'Email', value: 'no-reply@email.com', href: 'mailto:no-reply@email.com' },
    { label: 'Phone', value: '+381 23456 789 7', href: 'tel:+381234567897' },
    { label: 'Location', value: 'Street 1, Town, Country', href: '#' },
  ];

  protected readonly sent = signal(false);

  protected submit() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    console.log(this.profileForm.getRawValue());
    this.sent.set(true);
    this.profileForm.reset();
  }
}
