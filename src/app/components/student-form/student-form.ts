import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  editingStudentId: number | null = null;

  @Output() studentAdded = new EventEmitter<void>();

  message: string = '';

  studentForm;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService
  ) {
    this.studentForm = this.fb.nonNullable.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      age: [16, [
        Validators.required,
        Validators.min(16),
        Validators.max(100)
      ]]
    });
  }

  saveStudent(): void {

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      this.message = 'Please enter valid student details.';
      return;
    }

    const values = this.studentForm.getRawValue();

    if (this.editingStudentId !== null) {

      const updated = this.studentService.updateStudent({
        id: this.editingStudentId,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        course: values.course.trim(),
        age: values.age
      });

      if (!updated) {
        this.message = 'Student not found.';
        return;
      }

      this.message = 'Student updated successfully!';

    } else {

      const students = this.studentService.getStudents();

      const newId = students.length > 0
        ? Math.max(...students.map(student => student.id)) + 1
        : 101;

      this.studentService.addStudent({
        id: newId,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        course: values.course.trim(),
        age: values.age
      });

      this.message = 'Student added successfully!';
    }

    this.studentForm.reset();
    this.editingStudentId = null;
    this.studentAdded.emit();
  }

  loadStudentForEdit(student: Student): void {

    this.editingStudentId = student.id;

    this.studentForm.patchValue({
      fullName: student.fullName,
      email: student.email,
      course: student.course,
      age: student.age
    });

    this.message = '';
  }

}