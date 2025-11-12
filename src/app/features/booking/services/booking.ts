import { Injectable } from '@angular/core';
import { Flight } from '../../flights/services/flight';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Booking {
  // URL_Flights="https://freeapi.miniprojectideas.com/api/FlightBooking/?flightId=189";

  GETALLBOOKING="GetPassengerListByFlightId";
 constructor(private flightService:Flight,private http:HttpClient){} 

 getAllBooking(flightId:number){
  const queryParams=new HttpParams()
  .set('flightId',flightId);


  return this.http.get(`api/${this.GETALLBOOKING}`,{params:queryParams})
 }

}
