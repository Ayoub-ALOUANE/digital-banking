import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  public isAuthenticated: boolean = false;
  public roles: string[] = [];
  public username: string | undefined;
  public accessToken: string | undefined;

  constructor(private http: HttpClient, private router: Router) { }

  public login(username: string, password: string):Observable<any> {
    let options = {
      headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded')
    };
    let params = new HttpParams().set('username', username).set('password', password);
    return this.http.post('http://localhost:8080/auth/login', params.toString(), options);
  }

  public loadProfile(data: any) {
    this.accessToken = data['access-token'];
    let jwtData = atob(this.accessToken!.split('.')[1]);
    let decodedJwtData = JSON.parse(jwtData);
    this.username = decodedJwtData.sub;
    this.roles = decodedJwtData.scope.split(' ');
    this.isAuthenticated = true;
    window.localStorage.setItem("jwt-token", this.accessToken!);
  }

  public logout() {
    this.isAuthenticated = false;
    this.accessToken = undefined;
    this.username = undefined;
    this.roles = [];
    window.localStorage.removeItem("jwt-token");
    this.router.navigateByUrl('/login');
  }

  public loadToken() {
    this.accessToken = window.localStorage.getItem('jwt-token') || undefined;
    if(this.accessToken) {
      let jwtData = atob(this.accessToken.split('.')[1]);
      let decodedJwtData = JSON.parse(jwtData);
      // check if token is expired
      if(decodedJwtData.exp * 1000 < new Date().getTime()) {
        this.logout();
        return;
      }
      this.username = decodedJwtData.sub;
      this.roles = decodedJwtData.scope.split(' ');
      this.isAuthenticated = true;
    }
  }
}
