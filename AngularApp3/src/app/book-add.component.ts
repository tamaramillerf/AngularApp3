import { Component } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { BookService } from './book.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-add',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './book-add.component.html'
})
export class BookAddComponent {
  constructor(private service: BookService, private router: Router) {}

  addBook(f: NgForm) {
    if (f.valid) {
      this.service.addBook(f.value).subscribe({
        next: (res: any) => {
          this.router.navigate(['/list']);
        },
        error: (err: any) => {
          console.error('Connection failed:', err);
        }
      });
    }
  }
}