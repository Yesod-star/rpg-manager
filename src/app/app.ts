import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  styles: [`
    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #1e293b;
      padding: 1rem 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      margin: 0;
    }

    nav a, nav p {
      color: #f1f5f9;
      text-decoration: none;
      margin-right: 1.5rem;
      font-weight: 500;
      transition: color 0.2s ease;
    }

    nav a:last-child {
      margin-right: 0;
    }

    nav a:hover {
      color: #38bdf8;
    }
  `],
  template: `
    <nav>
      <div><p><strong>RPG MANAGER</strong></p></div>
      <div>
        <a routerLink="/">Lista</a>
        <a routerLink="/create">Criar</a>
      </div>
    </nav>

    <router-outlet></router-outlet>
  `
})
export class App {}