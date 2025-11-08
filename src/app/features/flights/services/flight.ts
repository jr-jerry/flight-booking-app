import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface Airport{
  "airportCode":string;
  "airportId":number;
  "airportName":string;
  "cityId":number;
  "cityName":string;
}
export interface ApiResponse{
  data:Airport[];
}
@Injectable({
  providedIn: 'root',
})

export class Flight {
   URL_AIRPORT="https://freeapi.miniprojectideas.com/api/FlightBooking";
   readonly Airport_Endpoint="GetAllAirport";
   constructor(private http:HttpClient){}

   getAllAirport(){
      return this.http.get('/api/GetAllAirport');
   }
}
