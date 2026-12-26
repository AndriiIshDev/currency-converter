import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Currency } from '../services/currency';

@Component({
  selector: 'app-converter',
  imports: [FormsModule],
  templateUrl: './converter.html',
  styleUrl: './converter.css',
})
export class Converter implements OnInit {
  private currencyService = inject(Currency);

  currencies = signal<Record<string, string>>({});
  amount = signal(1);
  from = signal('USD');
  to = signal('EUR');
  rate = signal<number | null>(null);
  error = signal('');

  options = computed(() => Object.entries(this.currencies()));
  result = computed(() => {
    const rate = this.rate();
    return rate === null ? null : this.amount() * rate;
  });

  ngOnInit() {
    this.currencyService.getCurrencies().subscribe({
      next: (c) => this.currencies.set(c),
      error: () => this.error.set('Failed to load the currency list'),
    });
    this.loadRate();
  }

  loadRate() {
    this.error.set('');
    this.currencyService.getRates(this.from()).subscribe({
      next: (r) => {
        const same = this.from() === this.to();
        this.rate.set(same ? 1 : (r.rates[this.to()] ?? null));
      },
      error: () => this.error.set('Failed to get the exchange rate'),
    });
  }

  swap() {
    const f = this.from();
    this.from.set(this.to());
    this.to.set(f);
    this.loadRate();
  }
}
