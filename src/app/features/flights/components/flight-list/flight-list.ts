import { Component, OnInit } from '@angular/core';
import { Flight } from '../../services/flight';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-flight-list',
  imports: [CommonModule],
  templateUrl: './flight-list.html',
  styleUrl: './flight-list.css',
})
export class FlightList implements OnInit {
  flight!:any;
  isBooked!:boolean;

  constructor(private flightService:Flight){}
  ngOnInit(): void {
    this.findFlights(); 
  }

  findFlights(){
    this.flightService.searchFlight$.subscribe({
      next:(searchData)=>{
        this.flightService.getFlightByDetails(searchData.from,searchData.to,searchData.date).subscribe({
          next:(flight:any)=>{
            console.log(flight?.data);
            this.flight=flight?.data;
            
          },
          error:(errors)=>{
            console.log(errors);
          }
        })
      },
      error:(error)=>{
        console.log(error);
      }
    })
  }

  bookFlight(flight:any){
    if(!this.isBooked){
      this.isBooked=true;
    }
    this.flightService.addBookFlight(flight);
    console.log(flight);
  }
}
