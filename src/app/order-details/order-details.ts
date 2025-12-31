import { Component } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-order-details',
  standalone: true, // needed if this is a standalone component
  imports: [
    CommonModule,
    HttpClientModule
  ],
  templateUrl: './order-details.html',
  styleUrls: ['./order-details.css'],
})
export class OrderDetails {
  orderDetails: any;
  orderId!: number;

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private datePipe: DatePipe,       // optional, if you want to use it in TS
    private decimalPipe: DecimalPipe  // optional
  ) {
    this.orderId = route.snapshot.params['orderId'];
  }

  ngOnInit(): void {
    this.http.get(`http://localhost:9999/order-service/orders/search/byCustomerId?projection=fullOrder&customerId=${this.orderId}`)
      .subscribe({
        next: data => this.orderDetails = data,
        error: err => console.error("Erreur lors de la récupération des produits :", err)
      });
  }

  getOrdersDetails(o: any) {
    this.router.navigateByUrl("/order-details/" + o.id);
  }
}
