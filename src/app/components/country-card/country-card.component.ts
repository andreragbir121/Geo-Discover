import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Country } from '../../models/country';

@Component({
  selector: 'app-country-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './country-card.component.html'
})
export class CountryCardComponent {
  @Input() country!: Country;
  @Output() selectCountry = new EventEmitter<string>();

  getFlagUrl(): string {
    const code = this.country.country_code ? this.country.country_code.toLowerCase() : 'un';
    return `https://flagcdn.com/w320/${code}.png`;
  }

  onSelect(): void {
    this.selectCountry.emit(`${this.country.name}, ${this.country.country}`);
  }
}