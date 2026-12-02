import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CountryListComponent } from './country-list.component';
import { CountryService } from '../../services/country.service';

describe('CountryListComponent', () => {
  let component: CountryListComponent;
  let fixture: ComponentFixture<CountryListComponent>;

  beforeEach(async () => {
    const mockService = {
      getAllCountries: () =>
        of([
          {
            id: 2,
            name: 'Tokyo',
            country: 'Japan',
            country_code: 'JP',
            population: 13960000,
            timezone: 'Asia/Tokyo',
            latitude: 35.6895,
            longitude: 139.6917
          }
        ]),
      searchCountries: () => of([])
    };

    await TestBed.configureTestingModule({
      imports: [CountryListComponent],
      providers: [{ provide: CountryService, useValue: mockService }]
    }).compileComponents();

    fixture = TestBed.createComponent(CountryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Component test
  it('should load locations on initialization', () => {
    expect(component.countries.length).toBe(1);
    expect(component.countries[0].name).toBe('Tokyo');
    expect(component.countries[0].country).toBe('Japan');
  });
});