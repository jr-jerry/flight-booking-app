import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',loadChildren:()=>import('./features/auth/auth-module').then(m=>m.AuthModule)
    },
    {
        path:'flights',
        loadChildren:()=>import('./features/flights/flights-module').then(m=>m.FlightsModule)
    },
    {
        path:'bookings',
        loadChildren:()=>import('./features/booking/booking-module').then(m=>m.BookingModule)
    },
    
];
