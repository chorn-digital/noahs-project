import {NgModule, isDevMode, importProvidersFrom} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {EstimateTimeComponent} from './pages/estimate-time/estimate-time.component';
import {BodyComponent} from './layout/body/body.component';
import {MaterialModule} from "./material/material.module";
import {DayRowMondayComponent} from './components/day-row-monday/day-row-monday.component';
import {DayRowTueComponent} from './components/day-row-tue/day-row-tue.component';
import {DayRowWedComponent} from './components/day-row-wed/day-row-wed.component';
import {DayRowThuComponent} from './components/day-row-thu/day-row-thu.component';
import {DayRowFriComponent} from './components/day-row-fri/day-row-fri.component';
import {DayRowSatComponent} from './components/day-row-sat/day-row-sat.component';
import {DayRowSunComponent} from './components/day-row-sun/day-row-sun.component';
import {EffectsModule} from '@ngrx/effects';
import {StoreModule} from '@ngrx/store';
import {StoreDevtoolsModule} from '@ngrx/store-devtools';
import {appReducer} from "./state/app/app.reducer";
import {provideHttpClient} from '@angular/common/http';
import {provideAnimations} from '@angular/platform-browser/animations';
import {MatNativeDateModule} from '@angular/material/core';
import {WaitingTimeComponent} from './components/waiting-time/waiting-time.component';
import {FormsModule} from "@angular/forms";
import {LoginComponent} from './pages/login/login.component';
import {ProgressBarComponent} from './components/progress-bar/progress-bar.component';
import {LocationRadioComponent} from './components/location-radio/location-radio.component';
import {MatCardModule} from "@angular/material/card";
import {MatProgressBarModule} from "@angular/material/progress-bar";
import {MatRadioModule} from "@angular/material/radio";
import {MatSliderModule} from "@angular/material/slider";
import {
  WaitingTimeProgressBarComponent
} from './components/waiting-time-progress-bar/waiting-time-progress-bar.component';
import { DayRowTimeStateTitleComponent } from './components/day-row-time-state-title/day-row-time-state-title.component';
import { ClosedComponent } from './pages/tv/opening/closed/closed.component';
import { OpeningComponent } from './pages/tv/opening/opening.component';
import { ClosedVerticalComponent } from './pages/tv/opening-vertical/closed-vertical/closed-vertical.component';
import { OpeningVerticalComponent } from './pages/tv/opening-vertical/opening-vertical.component';
import { BagsvaerdComponent } from './pages/tv/bagsvaerd/bagsvaerd.component';
import { BagsvaerdClosedComponent } from './pages/tv/bagsvaerd/bagsvaerd-closed/bagsvaerd-closed.component';
import { RoskildeComponent } from './pages/tv/roskilde/roskilde.component';
import { RoskildeClosedComponent } from './pages/tv/roskilde/roskilde-closed/roskilde-closed.component';
import { HerningComponent } from './pages/tv/herning/herning.component';
import { HerningClosedComponent } from './pages/tv/herning/herning-closed/herning-closed.component';
import { CoworkingComponent } from './pages/tv/coworking/coworking.component';
import { CoworkingClosedComponent } from './pages/tv/coworking/coworking-closed/coworking-closed.component';

// @ts-ignore
@NgModule({
  declarations: [
    AppComponent,
    EstimateTimeComponent,
    BodyComponent,
    DayRowMondayComponent,
    DayRowTueComponent,
    DayRowWedComponent,
    DayRowThuComponent,
    DayRowFriComponent,
    DayRowSatComponent,
    DayRowSunComponent,
    WaitingTimeComponent,
    LoginComponent,
    DayRowTimeStateTitleComponent,
    ClosedComponent,
    OpeningComponent,
    ClosedVerticalComponent,
    OpeningVerticalComponent,
    BagsvaerdComponent,
    BagsvaerdClosedComponent,
    RoskildeComponent,
    RoskildeClosedComponent,
    HerningComponent,
    HerningClosedComponent,
    CoworkingComponent,
    CoworkingClosedComponent
  ],
  imports: [
    WaitingTimeProgressBarComponent,
    LocationRadioComponent,
    ProgressBarComponent,
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    EffectsModule.forRoot([]),
    StoreModule.forRoot({
      app: appReducer
    }, {}),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: !isDevMode()
    }),
    FormsModule,
    MatCardModule,
    MatProgressBarModule,
    MatRadioModule,
    MatSliderModule
  ],
  providers: [
    provideAnimations(),
    provideHttpClient(),
    importProvidersFrom(MatNativeDateModule)
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor() {
  }
}
