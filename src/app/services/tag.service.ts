import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Tag } from '../models/tag';

@Injectable({
  providedIn: 'root'
})
export class TagService {
  apiUrl = '/api/tags/';

  constructor(private http: HttpClient) { }

  findAllTags(): Observable<Tag[]> {
    return this.http.get<Tag[]>(this.apiUrl);
  }

  findTagById(id: number): Observable<Tag> {
    return this.http.get<Tag>(this.apiUrl + id);
  }

  findTagsByStatus(status: string): Observable<any> {
    return this.http.get<any>(this.apiUrl + 'status/' + status);
  }

  createTag(tag: Tag): Observable<any> {
    return this.http.post<any>(this.apiUrl, tag);
  }

  updateTag(id: number, tag: Tag): Observable<Tag> {
    return this.http.put<Tag>(this.apiUrl + id, tag);
  }

  deleteTag(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + id);
  }
}
