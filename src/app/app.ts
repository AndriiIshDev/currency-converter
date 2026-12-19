import { Component, signal } from '@angular/core';
import { Converter } from './converter/converter';

@Component({
  imports: [Converter],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('currency-converter');
}
