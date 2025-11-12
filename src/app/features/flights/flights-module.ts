import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlightList } from './components/flight-list/flight-list';
import { RouterModule, Routes } from '@angular/router';
import { FlightLayout } from './layouts/flight-layout/flight-layout';
import { combineLatest } from 'rxjs';
import { FlightDetails } from './components/flight-details/flight-details';
import { FlightSearch } from './components/flight-search/flight-search';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Flight } from './services/flight';

const routes:Routes=[
  {
    path:'',
    component:FlightLayout,
    children:[
      {
        path:'search',component:FlightList
      },
      {
        path:':id',component:FlightDetails
      }
      
    ]
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
  ],
})
export class FlightsModule { }
