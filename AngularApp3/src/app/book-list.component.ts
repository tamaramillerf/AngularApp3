import { Component, OnInit } from '@angular/core';
import { BookService } from './book.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.component.html'
})
export class BookListComponent implements OnInit {
  books: any[] = [];

  constructor(private service: BookService) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.service.getBooks().subscribe({
      next: (data) => {
        this.books = data;
      },
      error: (err) => console.error(err)
    });
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this book?')) {
      this.service.deleteBook(id).subscribe({
        next: () => {
          this.loadBooks();
        },
        error: (err) => console.error(err)
      });
    }
  }
}