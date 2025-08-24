import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { UsersComponent } from './users';
import { StarWarsService } from '../services/star-wars';

describe('UsersComponent', () => {
  let fixture: ComponentFixture<UsersComponent>;
  let component: UsersComponent;

  const mockService = {
    getAllPeople: () =>
      of([
        { name: 'Leia Organa', height: '150', films: ['https://swapi.bry.com.br/api/films/1/'] },
        { name: 'Han Solo', height: '180', films: [] },
      ]),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UsersComponent],
      providers: [{ provide: StarWarsService, useValue: mockService }],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve renderizar a lista de usuários', () => {
    const compiled: HTMLElement = fixture.nativeElement;
    const items = compiled.querySelectorAll('li.user');
    expect(items.length).toBe(2);
    expect(compiled.textContent).toContain('Leia Organa');
    expect(compiled.textContent).toContain('Han Solo');
  });
});
