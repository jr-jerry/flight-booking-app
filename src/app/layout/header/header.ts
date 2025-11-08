import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  navItems=[
    {path:'/',label:'Home'},
    {path:'/flights',label:'Flights'},
    {path:'/bookings',label:'My Bookings'}
  ]
}
