import { Routes } from '@angular/router';
import { RegistrationFormComponent } from './components/forms/registration-form/registration-form.component';
import { SurveyFormComponent } from './components/forms/survey-form/survey-form.component';
import { EventBookingFormComponent } from './components/forms/event-booking-form/event-booking-form.component';

export const routes: Routes = [
    { path: 'register', component: RegistrationFormComponent },
    { path: 'survey', component: SurveyFormComponent },
    { path: 'booking', component: EventBookingFormComponent },
    { path: '', redirectTo: 'register', pathMatch: 'full' },
    { path: '**', redirectTo: 'register' }
];
