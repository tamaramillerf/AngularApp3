import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { BookListComponent } from './book-list.component';
import { BookAddComponent } from './book-add.component';
import { BookUpdateComponent } from './book-update.component'; 

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'list', component: BookListComponent },
  { path: 'add', component: BookAddComponent },
  { path: 'update/:id', component: BookUpdateComponent }, 
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];