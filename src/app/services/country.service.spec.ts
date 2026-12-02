import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CountryService } from './country.service';

describe('CountryService', () => {
  let service: CountryService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CountryService, provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CountryService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  // Service method test
  it('should retrieve locations via GET from Open-Meteo API', () => {
    const mockApiResponse = {
      results: [
        {
          id: 1,
          name: 'Port of Spain',
          country: 'Trinidad and Tobago',
          country_code: 'TT',
          population: 49031,
          timezone: 'America/Port_of_Spain',
          latitude: 10.6667,
          longitude: -61.5167
        }
      ]
    };

    service.getAllCountries().subscribe((locations) => {
      expect(locations.length).toBe(1);
      expect(locations[0].name).toBe('Port of Spain');
      expect(locations[0].country_code).toBe('TT');
    });

    const req = httpMock.expectOne(
      'https://geocoding-api.open-meteo.com/v1/search?name=Port&count=24&language=en&format=json'
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockApiResponse);
  });

  // Requirement 3E.4: Error-handling scenario test
  it('should return a user-friendly error message when API returns 500 or no results', () => {
    let caughtError: Error | undefined;

    service.searchCountries('UnknownPlace').subscribe({
      error: (err: Error) => {
        caughtError = err;
      }
    });

    const req = httpMock.expectOne(
      'https://geocoding-api.open-meteo.com/v1/search?name=UnknownPlace&count=24&language=en&format=json'
    );
    req.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });

    expect(caughtError).toBeTruthy();
    expect(caughtError?.message).toBe('The Geography API is currently unavailable. Try again later.');
  });
});