import { Routes } from '@angular/router';
import { BookListComponent } from './book-list.component';
import { BookAddComponent } from './book-add.component';
import { BookUpdateComponent } from './book-update.component';
export const routes: Routes = [
  { path: 'list', component: BookListComponent }, 
  { path: 'add', component: BookAddComponent },
  { path: 'update/:id', component: BookUpdateComponent },
  { path: '', redirectTo: 'list', pathMatch: 'full' }
];