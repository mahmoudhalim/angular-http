import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  httpClient = inject(HttpClient);
  API_URL = 'http://localhost:3001/users';
  getUsers(): Observable<User[]> {
    return this.httpClient.get(this.API_URL).pipe(map((response) => response as User[]));
  }

  getUser(id: number): Observable<User> {
    return this.httpClient.get(`${this.API_URL}/${id}`).pipe(map((response) => response as User));
  }

  createUser(user: User): Observable<User> {
    return this.httpClient.post(this.API_URL, user).pipe(map((response) => response as User));
  }

  updateUser(user: User): Observable<User> {
    return this.httpClient
      .put(`${this.API_URL}/${user.id}`, user)
      .pipe(map((response) => response as User));
  }

  deleteUser(id: number): Observable<User> {
    return this.httpClient
      .delete(`${this.API_URL}/${id}`)
      .pipe(map((response) => response as User));
  }
}
