import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {
  products = signal<any[]>([]); // signal for auto-change detection

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any>("http://localhost:8082/api/products?projection=fullProduct")
      .subscribe({
        next: data => {
          this.products.set(data._embedded?.products || []);
          console.log("Produits récupérés :", this.products());
        },
        error: err => console.error("Erreur lors de la récupération des produits :", err)
      });
  }
}
