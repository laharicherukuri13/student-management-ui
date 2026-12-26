import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentForm } from './student-form';

describe('StudentForm', () => {
  let component: StudentForm;
  let fixture: ComponentFixture<StudentForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentForm]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the student form', () => {
    expect(component).toBeTruthy();
  });

  it('should reject an empty student name', () => {
    component.studentForm.patchValue({
      fullName: ''
    });

    expect(component.studentForm.controls.fullName.invalid).toBe(true);
  });

  it('should reject an invalid email', () => {
    component.studentForm.patchValue({
      email: 'invalid-email'
    });

    expect(component.studentForm.controls.email.invalid).toBe(true);
  });

  it('should reject an age below 16', () => {
    component.studentForm.patchValue({
      age: 15
    });

    expect(component.studentForm.controls.age.invalid).toBe(true);
  });
});