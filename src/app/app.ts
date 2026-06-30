import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './shared/components/footer/footer';
import { Header } from './shared/components/header/header';
import { About } from './shared/components/about/about';
import { Modalities } from './shared/components/modalities/modalities';
import { Prices } from './shared/components/prices/prices';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, About, Footer, Modalities, Prices],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  protected readonly title = signal('portfolio-academia-angular');
}
