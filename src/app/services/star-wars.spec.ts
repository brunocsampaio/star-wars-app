import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { StarWarsService } from './star-wars';

describe('StarWarsService', () => {
  let service: StarWarsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(StarWarsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('deve paginar e agregar todas as pessoas', () => {
    const firstUrl = 'https://swapi.bry.com.br/api/people/';
    const nextUrl  = 'https://swapi.bry.com.br/api/people/?page=2';

    const p1 = { name: 'Luke Skywalker', height: '172', films: ['https://swapi.bry.com.br/api/films/1/'] };
    const p2 = { name: 'Darth Vader', height: '202', films: ['https://swapi.bry.com.br/api/films/1/'] };

    let result: any[] = [];
    service.getAllPeople().subscribe(v => (result = v));

    const req1 = http.expectOne(firstUrl);
    req1.flush({ count: 2, next: nextUrl, previous: null, results: [p1] });

    const req2 = http.expectOne(nextUrl);
    req2.flush({ count: 2, next: null, previous: firstUrl, results: [p2] });

    expect(result.length).toBe(2);
    expect(result[0].name).toBe('Luke Skywalker');
    expect(result[1].name).toBe('Darth Vader');
  });
});
