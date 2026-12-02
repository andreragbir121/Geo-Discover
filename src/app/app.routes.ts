import { Routes } from '@angular/router';
import { CountryListComponent } from './components/country-list/country-list.component';
import { FeedbackFormComponent } from './components/feedback-form/feedback-form.component';

export const routes: Routes = [
  { path: '', component: CountryListComponent },
  { path: 'request', component: FeedbackFormComponent },
  { path: '**', redirectTo: '' } // Redirect unknown URLs back to home
];