import {Component, ElementRef, Inject, OnInit} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {Router} from "@angular/router";
import {ApiService} from "../../services/api.service";
import {setLocation, setWaitingTime} from "../../state/app/app.actions";
import {DOCUMENT} from "@angular/common";
import {AppService} from "../../services/app.service";
import {ILocation} from "../../data/model/ILocation";
import {MESSAGE} from "../../data/MESSAGE";
import {PAGES} from "../../data/PAGES";
import {LOCATION_NO} from "../../data/LOCATIONS";

@Component({
  selector: 'app-estimate-time',
  templateUrl: './estimate-time.component.html',
  styleUrls: ['./estimate-time.component.scss']
})
export class EstimateTimeComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any
  images = {
    logo: "/assets/images/logo.png"
  }
  bottom = {
    weAreClose: `${MESSAGE.weAreClose.Danish}`,
    contact: `${MESSAGE.contactTeamMessage.Danish}`
  }
  message = MESSAGE

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private apiService: ApiService,
    private elementRef: ElementRef,
    private appService: AppService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  async ngOnInit() {
    const location: ILocation = this.appService.getLocation()
    if (location.locationName == null) {
      window.location.replace('/')
    }

    this.store.dispatch(setLocation({location: location}))
  }

  toggleBackground() {
    // @ts-ignore
    this.document.querySelector('body').classList.toggle('bg')
  }

  async onTV() {

    if (this.state.app.location.locationNo == LOCATION_NO.MenyBagsvaerd) {
      const url = this.router.serializeUrl(
        this.router.createUrlTree([PAGES.tvOpeningVertical])
      )

      window.open(url, '_blank')
      return
    }

    const url = this.router.serializeUrl(
      this.router.createUrlTree([PAGES.tvOpening])
    )

    window.open(url, '_blank')
  }

  async logout() {
    this.appService.logout()
    await this.router.navigateByUrl('/')
  }

  protected readonly MESSAGE = MESSAGE;
}
