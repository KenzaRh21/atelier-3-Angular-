import { Component, signal } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true, // ← important pour standalone component
  imports: [RouterOutlet, HttpClientModule, RouterLink], // ← ajouter HttpClientModule ici
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // ← attention: style**s**Urls
})
export class App {
  protected readonly title = signal('ecom-web-app');

  constructor(private http: HttpClient) {}

  fetchData() {
    this.http.get('https://api.example.com/data').subscribe(data => {
      console.log(data);
    });
  }
}
