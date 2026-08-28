import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Category } from '../models/category';
import { ListResponseModel } from '../models/list-response-model';
import { ResponseModel } from '../models/response-model';
import { SingleResponseModel } from '../models/single-response-model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = `${environment.apiUrl}/categories`;

  constructor(private httpClient: HttpClient) {}

  getAll(): Observable<ListResponseModel<Category>> {
    return this.httpClient.get<ListResponseModel<Category>>(`${this.apiUrl}/getall`);
  }

  getById(categoryId: number): Observable<SingleResponseModel<Category>> {
    return this.httpClient.get<SingleResponseModel<Category>>(
      `${this.apiUrl}/getbyid`,
      { params: { categoryId } }
    );
  }

  getByType(type: string): Observable<ListResponseModel<Category>> {
    return this.httpClient.get<ListResponseModel<Category>>(
      `${this.apiUrl}/getbytype`,
      { params: { type } }
    );
  }

  add(category: Category): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(`${this.apiUrl}/add`, category);
  }

  update(category: Category): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(`${this.apiUrl}/update`, category);
  }

  delete(category: Category): Observable<ResponseModel> {
    return this.httpClient.post<ResponseModel>(`${this.apiUrl}/delete`, category);
  }
}
