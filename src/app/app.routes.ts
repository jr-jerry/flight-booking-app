import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'flights',
        loadChildren:()=>import('./features/flights/flights-module').then(m=>m.FlightsModule)
    },
    {
        path:'bookings',
        loadChildren:()=>import('./features/booking/booking-module').then(m=>m.BookingModule)
    }
];
