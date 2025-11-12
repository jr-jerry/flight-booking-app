import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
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
   readonly Airport_Search_Endpoint="SearchFlight"

   //Shared flight search data
   private searchFlightDataSource=new BehaviorSubject<any>(null);
   searchFlight$=this.searchFlightDataSource.asObservable();

   //shared flight id between booking and flight
   private flightSubject=new BehaviorSubject<any>(null);
    flight$=this.flightSubject.asObservable();

    addBookFlight(flight:any){
      this.flightSubject.next(flight);
    }

   addSearchData(data:any){
    this.searchFlightDataSource.next(data);
   }

   constructor(private http:HttpClient){}

   getAllAirport(){
      return this.http.get('/api/GetAllAirport');
   }
   getFlightByDetails(departureAirportId:number,arrivalAiportId:number,date:any){
    const queryParams=new HttpParams()
    .set('departureAirportId',departureAirportId)
    .set('arrivalAirportId',arrivalAiportId)
    .set('dateOfTravel',date);

    return this.http.get(`api/${this.Airport_Search_Endpoint}`,{params:queryParams});
   }
}
