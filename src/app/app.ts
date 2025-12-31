import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Main } from './main/main';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { Experiences } from './experiences/experiences';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Main, About,Skills,Experiences,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
