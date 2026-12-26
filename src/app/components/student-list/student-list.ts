import {
  Component,
  OnInit,
  EventEmitter,
  Output
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];

  searchText: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    if (this.searchText.trim()) {
      this.students = this.studentService.searchStudents(this.searchText);
    } else {
      this.students = this.studentService.getStudents();
    }
  }

  searchStudents(): void {
    this.loadStudents();
  }
deleteStudent(id: number): void {

  const confirmed = window.confirm(
    'Are you sure you want to delete this student?'
  );

  if (confirmed) {

    const deleted = this.studentService.deleteStudent(id);

    if (deleted) {
      alert('Student deleted successfully!');

      this.loadStudents();

      this.studentDeleted.emit();

    } else {
      alert('Student not found.');
    }

  }
}
@Output() editStudent = new EventEmitter<Student>();
onEdit(student: Student): void {
  this.editStudent.emit(student);
}
@Output() studentDeleted = new EventEmitter<void>();
}