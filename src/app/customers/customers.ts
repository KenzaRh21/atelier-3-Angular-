import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './customers.html',
  styleUrls: ['./customers.css']
})
export class CustomersComponent implements OnInit{

  customers = signal<any[]>([]); // signal = reactive

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.http.get<any>("http://localhost:8081/api/customers?projection=fullProduct")
      .subscribe({
        next: data => {
          this.customers.set(data._embedded?.customers || []);
          console.log("Clients récupérés :", this.customers());
        },
        error: err => console.error("Erreur lors de la récupération des clients :", err)
      });
  }

  getOrders(c: any) {
    this.router.navigateByUrl("/orders/" + c.id);
  }
}
