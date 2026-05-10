import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AccountDetails, BankAccount } from '../models/account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  constructor(private http: HttpClient) { }

  public getAccount(accountId: string, page: number, size: number): Observable<AccountDetails> {
    return this.http.get<AccountDetails>(`${environment.backendHost}/accounts/${accountId}/pageOperations?page=${page}&size=${size}`);
  }

  public getAccounts(): Observable<Array<BankAccount>> {
    return this.http.get<Array<BankAccount>>(`${environment.backendHost}/accounts`);
  }

  public debit(accountId: string, amount: number, description: string): Observable<any> {
    let data = new FormData();
    data.append("accountId", accountId);
    data.append("amount", amount.toString());
    data.append("description", description);
    return this.http.post(`${environment.backendHost}/accounts/debit`, data);
  }

  public credit(accountId: string, amount: number, description: string): Observable<any> {
    let data = new FormData();
    data.append("accountId", accountId);
    data.append("amount", amount.toString());
    data.append("description", description);
    return this.http.post(`${environment.backendHost}/accounts/credit`, data);
  }

  public transfer(accountSource: string, accountDestination: string, amount: number): Observable<any> {
    let data = new FormData();
    data.append("accountSource", accountSource);
    data.append("accountDestination", accountDestination);
    data.append("amount", amount.toString());
    return this.http.post(`${environment.backendHost}/accounts/transfer`, data);
  }
}
