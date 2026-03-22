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

  addBook(bookData: any): Observable<any> {
    return this.http.post(`${this.url}/add.php`, bookData);
  }
}