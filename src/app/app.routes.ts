// app.routes.ts (vérification)
import { Routes } from '@angular/router';
// Importez le composant depuis votre fichier 'products.ts'
import { ProductsComponent } from './products/products';
import { CustomersComponent } from "./customers/customers";
import {Orders} from './orders/orders';
import {OrderDetails} from './order-details/order-details';

export const routes: Routes = [
  { path: '', component: ProductsComponent },
  { path: 'products', component: ProductsComponent },
  { path: "customers", component: CustomersComponent },
  { path: 'orders/:customerId', component: Orders },
  { path: 'order-details/:orderId', component: OrderDetails },
];

