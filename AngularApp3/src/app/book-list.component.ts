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
    this.service.getBooks().subscribe({
      next: (data: any) => {
        this.books = data;
      }
    });
  }
}