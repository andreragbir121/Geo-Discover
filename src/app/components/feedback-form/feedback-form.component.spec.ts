import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeedbackFormComponent } from './feedback-form.component';

describe('FeedbackFormComponent', () => {
  let component: FeedbackFormComponent;
  let fixture: ComponentFixture<FeedbackFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedbackFormComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(FeedbackFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Form validation test
  it('should mark form as invalid when empty or email format is wrong', () => {
    expect(component.preferenceForm.valid).toBeFalsy();

    component.preferenceForm.setValue({
      userName: 'Alex',
      email: 'not-an-email',
      countryName: 'Trinidad',
      notes: 'Great beaches'
    });

    expect(component.preferenceForm.valid).toBeFalsy();
    expect(component.f['email'].errors?.['email']).toBeTruthy();
  });
});