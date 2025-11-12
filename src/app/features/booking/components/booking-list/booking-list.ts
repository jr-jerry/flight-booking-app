import { Component, OnInit } from '@angular/core';
import { Booking } from '../../services/booking';
import { Flight } from '../../../flights/services/flight';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking-list',
  imports: [CommonModule],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.css',
})

export class BookingList implements OnInit {

  bookings:any;
  flightDetails:any;

  duration:any;
  bookedSeat!:any;

  allSeat:any;
  avaiblableSeat:number[]=[];

  constructor(private bookService:Booking,private flightService:Flight){}
  ngOnInit(): void {
    this.loadBooking();
    
  }
  loadBooking(){
    this.flightService.flight$.subscribe({
      next:(flight:any)=>{
        console.log('flight object from booking list ',flight);
        this.flightDetails=flight;
        this.getHourDiff(this.flightDetails.departureTime,this.flightDetails.arrivalTime);

        this.bookService.getAllBooking(flight?.flightId).subscribe({
          next:(Bookings:any)=>{
            console.log('this is from booking ',Bookings);
            this.bookings=Bookings;
            this.bookedSeat=this.bookings.data.map((booked:any)=>booked.seatNo)
            console.log(this.bookedSeat);
            this.allSeat=new Array(this.flightDetails.totalSeats).fill(0);

            this.updateAvailableSeats();
          },
          error:(error)=>{
            console.log(error);
          }
        })
      },
      error:(error)=>{
        console.log(error);
      }
    })
  }
  getHourDiff(start:string,end:string){
    let date1=new Date(`2024-10-11T${start}`);
    let date2=new Date(`2024-10-11T${end}`);

    let diffMili=date2.getTime()-date1.getTime();
    console.log("diffMiliSecond :",diffMili);
    if(diffMili<0){
      diffMili+=24*60*60*1000;
    }
    let diffHour=diffMili/(1000*60*60);
    console.log("diffHour :",diffHour);
    this.duration=diffHour.toFixed(2);
    console.log("duration : ",this.duration);
  }
  private updateAvailableSeats(){
    this.avaiblableSeat=this.allSeat.map((value:number,index:number)=>{
      if(this.bookedSeat.includes(index+1)){
        return 1;
      }
      return 0;
    })
  }
}
