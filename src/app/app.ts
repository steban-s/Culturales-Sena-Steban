import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Talleres } from './talleres/talleres';

@Component({
  imports: [RouterOutlet, Talleres],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('talleres_Steban');
}
