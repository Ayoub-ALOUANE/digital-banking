import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer.model';
import { Observable, catchError, throwError } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.css'
})
export class CustomersComponent implements OnInit {
  customers$!: Observable<Array<Customer>>;
  errorMessage!: string;
  searchFormGroup: FormGroup | undefined;

  constructor(
    private customerService: CustomerService,
    private fb: FormBuilder,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.searchFormGroup = this.fb.group({
      keyword: this.fb.control('')
    });
    this.handleSearchCustomers();
  }

  handleSearchCustomers() {
    let kw = this.searchFormGroup?.value.keyword;
    // For now, fetch all customers, or if backend supports keyword:
    if(kw) {
       // local filtering simulation or API call
       this.customers$ = this.customerService.searchCustomers(kw).pipe(
          catchError(err => {
            this.errorMessage = err.message;
            return throwError(err);
          })
       );
    } else {
       this.customers$ = this.customerService.getCustomers().pipe(
          catchError(err => {
            this.errorMessage = err.message;
            return throwError(err);
          })
       );
    }
  }

  handleDeleteCustomer(c: Customer) {
    if(!confirm("Êtes-vous sûr de vouloir supprimer ce client ?")) return;
    this.customerService.deleteCustomer(c.id).subscribe({
      next: (resp) => {
        this.handleSearchCustomers();
      },
      error: err => {
        console.log(err);
      }
    })
  }

  handleCustomerAccounts(customer: Customer) {
    // Navigating to accounts list or creating a new view
    // Here we can navigate to an accounts view filtering by customer if available
    this.router.navigateByUrl("/accounts", {state: customer});
  }
}
