import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Introduction } from './components/introduction/introduction';
import { About } from './components/about/about';

@Component({
  imports: [RouterOutlet, Navbar,Footer, Introduction, About],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('MyPortfolio');
}


