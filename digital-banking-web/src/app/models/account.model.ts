import { Customer } from "./customer.model";

export interface AccountDetails {
  accountId: string;
  balance: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  accountOperationDTOs: AccountOperation[];
}

export interface AccountOperation {
  id: number;
  operationDate: Date;
  amount: number;
  type: string;
  description: string;
}

export interface BankAccount {
  type: string;
  id: string;
  balance: number;
  createdAt: Date;
  status: string;
  customerDTO: Customer;
  overDraft?: number;
  interestRate?: number;
}
