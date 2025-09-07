import {Component} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {Router} from "@angular/router";
import {LOCATIONS} from "../../data/LOCATIONS";
import {resetLogin, setLocation, setLogin, setWaitingTime} from "../../state/app/app.actions";
import {environment} from "../../../environments/environment";
import {ILocation} from "../../model/ILocation";
import {AppService} from "../../services/app.service";
import {IMAGES} from "../../data/IMAGES";
import {ThemePalette} from "@angular/material/core";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  state$ = this.store.pipe(select(selectAppState))
  state: any
  locations = LOCATIONS
  selectedLocation: ILocation = LOCATIONS[1]
  password: any = null
  images = IMAGES
  color: ThemePalette = 'primary';

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private appService: AppService
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  selectionLocation(location: any) {
    this.selectedLocation = location
    this.store.dispatch(setLocation({location: location}))
  }

  async login() {
    if (this.password == environment.CREDENTIAL) {
      this.store.dispatch(setLogin())
      this.appService.login(this.selectedLocation)
      await this.router.navigateByUrl('/estimate-time')
    }

    this.store.dispatch(resetLogin())
  }
}
