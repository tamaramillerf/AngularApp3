import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BookService } from './book.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-update',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './book-update.component.html'
})
export class BookUpdateComponent implements OnInit {
  book: any = {};

  constructor(
    private route: ActivatedRoute,
    private service: BookService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.service.getBookById(id).subscribe({
      next: (data) => this.book = data,
      error: (err) => console.error(err)
    });
  }

  onSubmit() {
    this.service.updateBook(this.book).subscribe({
      next: () => this.router.navigate(['/list']),
      error: (err) => console.error(err)
    });
  }
}