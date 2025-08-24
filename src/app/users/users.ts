import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StarWarsService, Person } from '../services/star-wars';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css'],
})
export class UsersComponent implements OnInit {
  private sw = inject(StarWarsService);

  loading = false;
  error?: string;
  people: Person[] = [];

  ngOnInit(): void {
    this.loading = true;
    this.sw.getAllPeople().subscribe({
      next: (list) => (this.people = list),
      error: () => (this.error = 'Falha ao carregar usuários.'),
      complete: () => (this.loading = false),
    });
  }

  filmId(url: string): string {
    const m = url?.match(/\/films\/(\d+)\//);
    return m ? `Filme ${m[1]}` : url;
  }

  trackByName = (_: number, p: Person) => p.name;
}
