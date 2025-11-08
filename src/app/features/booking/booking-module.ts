import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { BookingList } from './components/booking-list/booking-list';
import { BookingForm } from './components/booking-form/booking-form';
const route:Routes=[
  {
    path:'',component:BookingList
  },
  {
    path:'add',component:BookingForm
  }
]
@NgModule({
  declarations: [],
  imports: [
    CommonModule,RouterModule.forChild(route)
  ]
})
export class BookingModule { }
