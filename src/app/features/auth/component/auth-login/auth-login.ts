import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-login',
  imports: [],
  templateUrl: './auth-login.html',
  styleUrl: './auth-login.css',
})
export class AuthLogin {
  constructor(private route:Router){}
  navigateToRegister(){
    this.route.navigate(['/register']);
  }
}
