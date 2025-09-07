import {AfterViewInit, Component, ElementRef, HostListener, Inject, OnDestroy, OnInit} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {Router} from "@angular/router";
import {ApiService} from "../../services/api.service";
import {NOAH_ITEM} from "../../data/NOAH_ITEM";
import {IData} from "../../model/IData";
import {setLocation, setWaitingTime} from "../../state/app/app.actions";
import {DOCUMENT} from "@angular/common";
import {WEEKDAY} from "../../data/WEEKDAY";
import {AppService} from "../../services/app.service";
import {ILocation} from "../../model/ILocation";
import {MESSAGE} from "../../data/MESSAGE";
import {PAGES} from "../../data/PAGES";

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

// - The restaurant is about to close > Restauranten er ved at lukke
// - The restaurant is now closed, we’re finishing up final orders > Restauranten har nu lukket, vi færdiggør de sidste ordrer
// - We are closed > Vi har lukket
// - Contact kundeservice@noahs.global for assistance > Skriv til kundeservice@noahs.global for at få hjælp
// - Estimated waiting time > Forventet ventetid
// - Opening Times > Åbningstider
// - Monday - Sunday > Mandag Tirsdag Onsdag Torsdag Fredag Lørdag Søndag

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
    this.store.dispatch(setLocation({location: location}))
  }

  toggleBackground() {
    // @ts-ignore
    this.document.querySelector('body').classList.toggle('bg')
  }

  async onTV() {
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
