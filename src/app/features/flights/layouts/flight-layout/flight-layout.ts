import { Component } from '@angular/core';
import { FlightSearch } from '../../components/flight-search/flight-search';
import { FlightList } from '../../components/flight-list/flight-list';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-flight-layout',
  imports: [FlightSearch,RouterOutlet],
  templateUrl: './flight-layout.html',
  styleUrl: './flight-layout.css',
})
export class FlightLayout {

}
