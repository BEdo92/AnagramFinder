import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface AnagramResult {
  word: string;
  anagrams: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AnagramService {
private readonly baseUrl = 'https://localhost:7000/api';
  constructor(private http: HttpClient) { }

  getAnagrams(word: string): Observable<AnagramResult> {
    return this.http.post<string[]>(`${this.baseUrl}/anagram`, { word: word })
      .pipe(
        map((anagrams: string[]) => ({ word: word, anagrams: anagrams }))
      );
  }
}
