import { Component, OnInit, inject } from '@angular/core';
import { TranslationService } from '../services/translation.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  translationService = inject(TranslationService);

  menuItems = [
    { key: 'nav.about', anchor: 'about' },
    { key: 'nav.skills', anchor: 'skills' },
    { key: 'nav.experiences', anchor: 'experiences' },
    { key: 'nav.contact', anchor: 'contact' }
  ];
  isDarkMode = true;

  ngOnInit() {
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      this.isDarkMode = false;
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }
}
