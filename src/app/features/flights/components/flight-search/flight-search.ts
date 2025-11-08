import { Component, OnInit } from '@angular/core';
import { Airport, Flight } from '../../services/flight';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-flight-search',
  templateUrl: './flight-search.html',
    styleUrl: './flight-search.css',
  imports:[CommonModule,FormsModule]
})
export class FlightSearch implements OnInit {
  AirportList:any=[];
    constructor(private airPortService:Flight){}
    flight:{from:string,to:string,date:Date | null}={
      from:'',to:'',date:null
    };
      
  ngOnInit(): void {
    this.airPortService.getAllAirport().subscribe({
      next:(response:any)=>{
        this.AirportList=response.data;
        console.log(this.AirportList);
      },
      error:(error)=>{
        console.log(error);
      }
    })
  }

  onSearch(flightForm:NgForm){
    if(flightForm.valid){
      console.log(flightForm);
    }else{
      console.log("form invalid");
    }
  }

}
