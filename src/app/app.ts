import { Component } from '@angular/core';

import { Dashboard } from './components/dashboard/dashboard';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Dashboard, StudentForm, StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}