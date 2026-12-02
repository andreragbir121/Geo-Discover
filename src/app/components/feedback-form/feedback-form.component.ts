import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

interface SavedPreference {
  userName: string;
  email: string;
  countryName: string;
  notes: string;
}

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './feedback-form.component.html',
})
export class FeedbackFormComponent {
  preferenceForm: FormGroup;
  submitted: boolean = false;
  successMessage: string = '';
  savedList: SavedPreference[] = [];

  constructor(private fb: FormBuilder) {
    this.preferenceForm = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      countryName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      notes: ['', [Validators.required, Validators.maxLength(200)]]
    });
  }

  // Easy getter for template validation checks
  get f() {
    return this.preferenceForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.successMessage = '';

    // Prevent invalid form submission
    if (this.preferenceForm.invalid) {
      return;
    }

    // Save locally
    this.savedList.push(this.preferenceForm.value);
    this.successMessage = 'Your country preference has been saved locally!';
    this.preferenceForm.reset();
    this.submitted = false;
  }
}