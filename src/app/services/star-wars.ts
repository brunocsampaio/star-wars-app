import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EMPTY, Observable } from 'rxjs';
import { expand, map, reduce } from 'rxjs/operators';

export interface Person {
  name: string;
  height: string;
  films: string[];
}

interface PeopleResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Person[];
}

@Injectable({ providedIn: 'root' })
export class StarWarsService {
  private http = inject(HttpClient);
  private baseUrl = 'https://swapi.bry.com.br/api';

  getAllPeople(): Observable<Person[]> {
    const firstUrl = `${this.baseUrl}/people/`;
    return this.http.get<PeopleResponse>(firstUrl).pipe(
      expand((res) => (res.next ? this.http.get<PeopleResponse>(res.next) : EMPTY)),
      map((res) => res.results),
      reduce((acc, cur) => acc.concat(cur), [] as Person[])
    );
  }
}
