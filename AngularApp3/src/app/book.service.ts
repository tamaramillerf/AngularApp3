import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private url = 'http://localhost/AngularApp3';

  constructor(private http: HttpClient) {}

  getBooks(): Observable<any> {
    return this.http.get(`${this.url}/list.php`);
  }

  addBook(book: any): Observable<any> {
    return this.http.post(`${this.url}/add.php`, book);
  }

  deleteBook(id: any): Observable<any> {
    return this.http.get(`${this.url}/delete.php?id=${id}`);
  }

  getBookById(id: any): Observable<any> {
    return this.http.get(`${this.url}/get_book.php?id=${id}`);
  }

  updateBook(book: any): Observable<any> {
    return this.http.post(`${this.url}/update.php`, book);
  }
}