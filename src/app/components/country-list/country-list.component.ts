import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CountryService } from '../../services/country.service';
import { Country } from '../../models/country';
import { CountryCardComponent } from '../country-card/country-card.component';

@Component({
  selector: 'app-country-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CountryCardComponent],
  templateUrl: './country-list.component.html'
})
export class CountryListComponent implements OnInit {
  countries: Country[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';
  bookmarkedMessage: string = '';

  constructor(
    private countryService: CountryService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadAllCountries();
  }

  loadAllCountries(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.countryService.getAllCountries().subscribe({
      next: (data) => {
        this.countries = data.slice(0, 24);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSearch(): void {
    const query = this.searchTerm.trim();

    if (!query) {
      this.errorMessage = 'Please enter a valid country name before searching.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.countries = [];

    this.countryService.searchCountries(query).subscribe({
      next: (data) => {
        this.countries = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onReset(): void {
    this.searchTerm = '';
    this.bookmarkedMessage = '';
    this.loadAllCountries();
  }

  handleBookmark(countryName: string): void {
    this.bookmarkedMessage = `Added ${countryName} to your session bookmarks!`;
  }
}