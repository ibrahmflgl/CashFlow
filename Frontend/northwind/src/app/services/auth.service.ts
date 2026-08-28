import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AccessToken } from '../models/access-token';
import { LoginModel } from '../models/login-model';
import { RegisterModel } from '../models/register-model';
import { SingleResponseModel } from '../models/single-response-model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private readonly tokenKey = 'cashflow_token';
  private readonly expirationKey = 'cashflow_token_expiration';

  constructor(
    private httpClient: HttpClient,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  login(loginModel: LoginModel): Observable<SingleResponseModel<AccessToken>> {
    return this.httpClient.post<SingleResponseModel<AccessToken>>(`${this.apiUrl}/login`, loginModel);
  }

  register(registerModel: RegisterModel): Observable<SingleResponseModel<AccessToken>> {
    return this.httpClient.post<SingleResponseModel<AccessToken>>(`${this.apiUrl}/register`, registerModel);
  }

  saveToken(accessToken: AccessToken): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    localStorage.setItem(this.tokenKey, accessToken.token);
    localStorage.setItem(this.expirationKey, accessToken.expiration);
  }

  getToken(): string | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    return localStorage.getItem(this.tokenKey);
  }

  logout(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.expirationKey);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }

    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    const expiration = localStorage.getItem(this.expirationKey);
    if (!expiration) {
      return false;
    }

    return new Date(expiration).getTime() > Date.now();
  }
}
