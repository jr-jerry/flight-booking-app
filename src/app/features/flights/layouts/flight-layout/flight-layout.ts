import { Component } from '@angular/core';
import { FlightSearch } from '../../components/flight-search/flight-search';
import { FlightList } from '../../components/flight-list/flight-list';

@Component({
  selector: 'app-flight-layout',
  imports: [FlightSearch,FlightList],
  templateUrl: './flight-layout.html',
  styleUrl: './flight-layout.css',
})
export class FlightLayout {

}
