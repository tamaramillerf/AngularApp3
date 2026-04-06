import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private url = 'http://localhost/AngularApp3';

  constructor(private http: HttpClient) { }

  getBooks(): Observable<any> {
    return this.http.get(`${this.url}/list.php?t=${new Date().getTime()}`);
  }

  getBookById(id: number): Observable<any> {
    return this.http.get(`${this.url}/get_book.php?id=${id}`);
  }

  addBook(bookData: any): Observable<any> {
    return this.http.post(`${this.url}/add.php`, bookData);
  }

  updateBook(bookData: any): Observable<any> {
    return this.http.post(`${this.url}/update.php`, bookData);
  }

  deleteBook(id: number): Observable<any> {
    return this.http.get(`${this.url}/delete.php?id=${id}`);
  }

  uploadImage(formData: FormData): Observable<any> {
    return this.http.post(`${this.url}/upload.php`, formData);
  }
}