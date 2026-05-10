import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  constructor(private http: HttpClient) { }

  public getCustomers(): Observable<Array<Customer>> {
    return this.http.get<Array<Customer>>(`${environment.backendHost}/customers`);
  }

  public searchCustomers(keyword: string): Observable<Array<Customer>> {
    // The backend in Part 1 did not have a search endpoint natively, so we might need to filter locally or use a standard GET if we didn't implement search in backend.
    // Assuming backend returns all for now, we will handle it locally or expect a search endpoint if added.
    return this.http.get<Array<Customer>>(`${environment.backendHost}/customers?keyword=${keyword}`);
  }

  public saveCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(`${environment.backendHost}/customers`, customer);
  }

  public deleteCustomer(id: number): Observable<any> {
    return this.http.delete(`${environment.backendHost}/customers/${id}`);
  }
}
