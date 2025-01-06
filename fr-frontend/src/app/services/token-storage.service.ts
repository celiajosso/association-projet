import {Injectable} from '@angular/core';
import {jwtDecode} from "jwt-decode";
import {UserToken} from '../../utils/types';

const TOKEN_KEY = 'token';
const USERNAME_KEY = 'username';
const IS_LOGGED_IN = 'isLoggedIn';
const IS_LOGGED = 'true';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  public clear(): void {
    localStorage.clear();
  }

  public save(token: string): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(IS_LOGGED_IN);
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(IS_LOGGED_IN, IS_LOGGED);
  }

  public getToken(): string {
    const token = localStorage.getItem(TOKEN_KEY);
    return token === null ? '' : token;
  }

  public getUser(): UserToken | undefined {
    const token = localStorage.getItem(TOKEN_KEY);
    return token === null ? undefined : jwtDecode(token);
  }

  public isLogged(): boolean {
    return localStorage.getItem(IS_LOGGED_IN) === 'true';
  }
}
