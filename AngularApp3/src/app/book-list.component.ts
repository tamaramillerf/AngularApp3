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
    console.log('Attempting to fetch books...');
    this.service.getBooks().subscribe({
      next: (data) => {
        console.log('SUCCESS: Received 12 books from PHP:', data);
        this.books = data;
      },
      error: (err) => {
        console.error('SERVER ERROR: Could not talk to PHP:', err);
      }
    });
  }

  onDelete(id: any) {
    if(confirm('Delete this book?')) {
      this.service.deleteBook(id).subscribe(() => this.loadBooks());
    }
  }
}