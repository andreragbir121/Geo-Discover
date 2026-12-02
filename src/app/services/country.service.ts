import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Country } from '../models/country';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private baseUrl = 'https://geocoding-api.open-meteo.com/v1/search';

  constructor(private http: HttpClient) {}

  // Load initial destinations on page load
  getAllCountries(): Observable<Country[]> {
    return this.searchCountries('Port');
  }

  // Search locations & countries by name
  searchCountries(name: string): Observable<Country[]> {
    const url = `${this.baseUrl}?name=${encodeURIComponent(name)}&count=24&language=en&format=json`;
    return this.http.get<{ results?: Country[] }>(url).pipe(
      map((response) => {
        if (!response.results || response.results.length === 0) {
          throw new Error('No countries or locations matched your search.');
        }
        return response.results;
      }),
      catchError(this.handleError)
    );
  }

  // Centralized Error Handling
  private handleError(error: any) {
    if (error instanceof Error && error.message === 'No countries or locations matched your search.') {
      return throwError(() => error);
    }

    let errorMessage = 'An unexpected error occurred.';
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        errorMessage = 'Network error: Please check your internet connection.';
      } else if (error.status === 404) {
        errorMessage = 'No countries matched your search.';
      } else if (error.status >= 500) {
        errorMessage = 'The Geography API is currently unavailable. Try again later.';
      }
    }
    return throwError(() => new Error(errorMessage));
  }
}