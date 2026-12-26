import { Injectable, signal } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  // Store student records in memory
  private students: Student[] = [];

  // Reactive total student count
  totalStudents = signal(0);

  constructor() {}

  // Add a new student
  addStudent(student: Student): void {

    this.students.push(student);

    // Update dashboard count
    this.totalStudents.set(this.students.length);
  }

  // Get all students
  getStudents(): Student[] {

    return [...this.students];
  }

  // Update an existing student
  updateStudent(updatedStudent: Student): boolean {

    const index = this.students.findIndex(
      student => student.id === updatedStudent.id
    );

    if (index !== -1) {

      this.students[index] = updatedStudent;

      return true;
    }

    return false;
  }

  // Delete a student
  deleteStudent(id: number): boolean {

    const index = this.students.findIndex(
      student => student.id === id
    );

    if (index !== -1) {

      this.students.splice(index, 1);

      // Update dashboard count
      this.totalStudents.set(this.students.length);

      return true;
    }

    return false;
  }

  // Search students by name, email or course
  searchStudents(keyword: string): Student[] {

    const searchText = keyword.toLowerCase().trim();

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText) ||
      student.course.toLowerCase().includes(searchText)
    );
  }

}