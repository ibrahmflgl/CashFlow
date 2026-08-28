import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Balance } from '../models/balance';
import { ListResponseModel } from '../models/list-response-model';
import { MonthlyBalance } from '../models/monthly-balance';
import { ResponseModel } from '../models/response-model';
import { SingleResponseModel } from '../models/single-response-model';
import { Transaction } from '../models/transaction';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = `${environment.apiUrl}/transactions`;

  constructor(private httpClient: HttpClient) {}

  getAll(): Observable<ListResponseModel<Transaction>> {
    return this.httpClient.get<ListResponseModel<Transaction>>(`${this.apiUrl}/getall`);
  }

  getById(transactionId: number): Observable<SingleResponseModel<Transaction>> {
    return this.httpClient.get<SingleResponseModel<Transaction>>(
      `${this.apiUrl}/getbyid`,
      { params: { transactionId } }
    );
  }

  getByType(type: string): Observable<ListResponseModel<Transaction>> {
    return this.httpClient.get<ListResponseModel<Transaction>>(
      `${this.apiUrl}/getbytype`,
      { params: { type } }
    );
  }

  getByCategoryId(categoryId: number): Observable<ListResponseModel<Transaction>> {
    return this.httpClient.get<ListResponseModel<Transaction>>(
      `${this.apiUrl}/getbycategoryid`,
      { params: { categoryId } }
    );
  }

  getByDateRange(startDate: string, endDate: string): Observable<ListResponseModel<Transaction>> {
    return this.httpClient.get<ListResponseModel<Transaction>>(
      `${this.apiUrl}/getbydaterange`,
      { params: { startDate, endDate } }
    );
  }

  getBalanceSummary(): Observable<SingleResponseModel<Balance>> {
    return this.httpClient.get<SingleResponseModel<Balance>>(`${this.apiUrl}/getbalancesummary`);
  }

  getMonthlySummary(monthCount = 6): Observable<ListResponseModel<MonthlyBalance>> {
    return this.httpClient.get<ListResponseModel<MonthlyBalance>>(
      `${this.apiUrl}/getmonthlysummary`,
      { params: { monthCount } }
    );
  }

  add(transaction: Transaction): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(`${this.apiUrl}/add`, transaction);
  }

  update(transaction: Transaction): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(`${this.apiUrl}/update`, transaction);
  }

  delete(transaction: Transaction): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(`${this.apiUrl}/delete`, transaction);
  }
}
