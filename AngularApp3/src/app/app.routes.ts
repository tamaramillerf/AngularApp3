import { Routes } from '@angular/router';
import { BookListComponent } from './book-list.component';
import { BookAddComponent } from './book-add.component';

export const routes: Routes = [
  { path: 'list', component: BookListComponent }, // Must be BookListComponent
  { path: 'add', component: BookAddComponent },
  { path: '', redirectTo: 'list', pathMatch: 'full' }
];