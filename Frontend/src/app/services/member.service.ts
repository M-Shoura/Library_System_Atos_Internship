import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Member } from '../models/member.model';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private apiUrl = 'https://localhost:7282/Members'; // Assumes controller is MembersController

  constructor(private http: HttpClient) { }

  // This will get all members. Assumes your MembersController is secured
  // and the AuthInterceptor will add the token.
  getAllMembers(): Observable<Member[]> {
    return this.http.get<Member[]>(this.apiUrl);
  }
}