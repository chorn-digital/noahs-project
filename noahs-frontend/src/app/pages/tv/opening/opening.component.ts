import {Component, ElementRef, Inject, OnInit} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../../state/app/app.state";
import {DomSanitizer, SafeResourceUrl} from "@angular/platform-browser";
import {IMAGES} from "../../../data/IMAGES";
import {PAGES} from "../../../data/PAGES";
import {MESSAGE} from "../../../data/MESSAGE";
import {Router} from "@angular/router";
import {ApiService} from "../../../services/api.service";
import {AppService} from "../../../services/app.service";
import {DOCUMENT} from "@angular/common";
import {ILocation} from "../../../model/ILocation";
import {
  setFri,
  setLocation,
  setMon,
  setSat, setSun,
  setThu,
  setTue,
  setWaitingTime,
  setWed
} from "../../../state/app/app.actions";
import {IData} from "../../../model/IData";
import {NOAH_ITEM} from "../../../data/NOAH_ITEM";
import {WEEKDAY} from "../../../data/WEEKDAY";

@Component({
  selector: 'app-openning',
  templateUrl: './opening.component.html',
  styleUrls: ['./opening.component.scss']
})
export class OpeningComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any
  urlMeny = "https://wosb.futureordering.com/"
  urlOdenseCorworking = "http://noahsg1-osb.boringproxy-northeurope.muneris.cloud:33487"
  urlRoskilde = "https://noahsg4-osb.boringproxy-northeurope.muneris.cloud"
  urlPosSafe: SafeResourceUrl | undefined
  urlPos: string | undefined
  image = IMAGES
  pages = PAGES
  kitchenMessage = {
    bDisplay: false,
    bClosed: false,
    message: ""
  }
  message = MESSAGE
  isActiveLink: boolean | undefined
  countdownRefreshPage = 90

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private apiService: ApiService,
    private appService: AppService,
    public sanitizer: DomSanitizer,
    private elementRef: ElementRef,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  async ngOnInit() {
    const location: ILocation = this.appService.getLocation()
    this.store.dispatch(setLocation({location: location}))

    await this.refreshWaitingTime()
    await this.setKitchenAlertMessage()
    await this.definePosUrl(location)

    if (this.kitchenMessage.bClosed) {
      await this.router.navigateByUrl(PAGES.tvClosed)
    }

    setInterval(async () => {
      if (!this.appService.isLogin()) window.location.replace('/')

      await this.refreshWaitingTime()
      await this.setKitchenAlertMessage()
      await this.definePosUrl(location)

      if (this.countdownRefreshPage > 0) {
        this.countdownRefreshPage -= 1
      } else {
        this.countdownRefreshPage = 90
        window.location.replace(PAGES.tvOpening)
      }

    }, 5000)
  }

  async refreshWaitingTime() {
    const refresh = await this.apiService.getDataByLocation()

    if (refresh.status !== 200) return;

    this.store.dispatch(setWaitingTime({
      waitingTime: {
        hour: refresh.data.waitingTime.open_hour,
        min: refresh.data.waitingTime.open_min
      }
    }))

    this.store.dispatch(setMon({
      mon: {
        openHour: refresh.data.mon.open_hour,
        openMin: refresh.data.mon.open_min,
        closeHour: refresh.data.mon.close_hour,
        closeMin: refresh.data.mon.close_min
      }
    }))

    this.store.dispatch(setTue({
      tue: {
        openHour: refresh.data.tue.open_hour,
        openMin: refresh.data.tue.open_min,
        closeHour: refresh.data.tue.close_hour,
        closeMin: refresh.data.tue.close_min
      }
    }))

    this.store.dispatch(setWed({
      wed: {
        openHour: refresh.data.wed.open_hour,
        openMin: refresh.data.wed.open_min,
        closeHour: refresh.data.wed.close_hour,
        closeMin: refresh.data.wed.close_min
      }
    }))

    this.store.dispatch(setThu({
      thu: {
        openHour: refresh.data.thu.open_hour,
        openMin: refresh.data.thu.open_min,
        closeHour: refresh.data.thu.close_hour,
        closeMin: refresh.data.thu.close_min
      }
    }))

    this.store.dispatch(setFri({
      fri: {
        openHour: refresh.data.fri.open_hour,
        openMin: refresh.data.fri.open_min,
        closeHour: refresh.data.fri.close_hour,
        closeMin: refresh.data.fri.close_min
      }
    }))

    this.store.dispatch(setSat({
      sat: {
        openHour: refresh.data.sat.open_hour,
        openMin: refresh.data.sat.open_min,
        closeHour: refresh.data.sat.close_hour,
        closeMin: refresh.data.sat.close_min
      }
    }))

    this.store.dispatch(setSun({
      sun: {
        openHour: refresh.data.sun.open_hour,
        openMin: refresh.data.sun.open_min,
        closeHour: refresh.data.sun.close_hour,
        closeMin: refresh.data.sun.close_min
      }
    }))
  }

  async setKitchenAlertMessage() {
    const date = new Date()
    const totalCurMin = date.getHours() * 60 + date.getMinutes()

    switch (new Date().getDay()) {
      case WEEKDAY.MON:
        await this.setMessage(
          totalCurMin,
          this.state.app.mon.closeHour, this.state.app.mon.closeMin,
          this.state.app.mon.openHour, this.state.app.mon.openMin)
        break

      case WEEKDAY.TUE:
        await this.setMessage(
          totalCurMin,
          this.state.app.tue.closeHour, this.state.app.tue.closeMin,
          this.state.app.tue.openHour, this.state.app.tue.openMin)
        break

      case WEEKDAY.WED:
        await this.setMessage(
          totalCurMin,
          this.state.app.wed.closeHour, this.state.app.wed.closeMin,
          this.state.app.wed.openHour, this.state.app.wed.openMin)
        break

      case WEEKDAY.THU:
        await this.setMessage(
          totalCurMin,
          this.state.app.thu.closeHour, this.state.app.thu.closeMin,
          this.state.app.thu.openHour, this.state.app.thu.openMin)
        break

      case WEEKDAY.FRI:
        await this.setMessage(
          totalCurMin,
          this.state.app.fri.closeHour, this.state.app.fri.closeMin,
          this.state.app.fri.openHour, this.state.app.fri.openMin)
        break

      case WEEKDAY.SAT:
        await this.setMessage(
          totalCurMin,
          this.state.app.sat.closeHour, this.state.app.sat.closeMin,
          this.state.app.sat.openHour, this.state.app.sat.openMin)
        break

      case WEEKDAY.SUN:
        await this.setMessage(
          totalCurMin,
          this.state.app.sun.closeHour, this.state.app.sun.closeMin,
          this.state.app.sun.openHour, this.state.app.sun.openMin)
        break

      default:
        break
    }
  }

  async definePosUrl(location: ILocation) {
    switch (location.locationNo) {
      case 1:
        this.urlPosSafe = this.sanitizer.bypassSecurityTrustResourceUrl(this.urlRoskilde)
        this.urlPos = this.urlRoskilde
        this.isActiveLink = await this.activeLink(this.urlPos)
        break

      case 4:
        this.urlPosSafe = this.sanitizer.bypassSecurityTrustResourceUrl(this.urlOdenseCorworking)
        this.urlPos = this.urlOdenseCorworking
        this.isActiveLink = await this.activeLink(this.urlPos)
        break

      default:
        this.urlPosSafe = this.sanitizer.bypassSecurityTrustResourceUrl(this.urlMeny)
        this.urlPos = this.urlMeny
        this.isActiveLink = await this.activeLink(this.urlPos)
        break
    }
  }

  async activeLink(url: string) {
    if (url != undefined) { // @ts-ignore
      return fetch(url)
        .then(() => {
          return true
        })
        .catch(() => {
          return false
        })
    }

    return undefined;
  }

  isOpenHour = (totalCurMin: any, openHour: any, openMin: any) => {
    const totalOpenMin = openHour * 60 + openMin
    const openMinDiff = totalCurMin - totalOpenMin
    return openMinDiff >= 0
  }

  resetKitchenMessage = () => {
    this.kitchenMessage.bDisplay = false
    this.kitchenMessage.bClosed = false
    this.kitchenMessage.message = ""
  }

  setKitchenMessage = (message: any) => {
    this.kitchenMessage.bDisplay = true
    this.kitchenMessage.bClosed = false
    this.kitchenMessage.message = message
  }

  async setMessage(totalCurMin: any, closeHour: any, closeMin: any, openHour: any, openMin: any) {
    const totalCloseMin = closeHour * 60 + closeMin
    const closedMinDiff = totalCurMin - totalCloseMin

    const closeHourFormat = closeHour.toString().padStart(2, '0')
    const closeMinFormat = closeMin.toString().padStart(2, '0')

    const MESSAGES = {
      restaurantIsAboutToClose: `${MESSAGE.restaurantIsAboutToClose.Danish} (${closeHourFormat}:${closeMinFormat})`,
      restaurantIsNowClose: `${MESSAGE.restaurantIsNowClose.Danish}`,
      weAreClosed: `${MESSAGE.weAreClose.Danish}`,
      contactTeamMessage: `${MESSAGE.contactTeamMessage.Danish}`
    }

    this.resetKitchenMessage()

    if (this.isOpenHour(totalCurMin, openHour, openMin)) {
      if (closedMinDiff >= 15) {
        await this.router.navigateByUrl(PAGES.tvClosed)
      }

      if (closedMinDiff >= -15 && closedMinDiff < 0 && !this.kitchenMessage.bClosed) {
        this.setKitchenMessage(MESSAGES.restaurantIsAboutToClose)
      }

      if (closedMinDiff >= 0 && closedMinDiff < 15 && !this.kitchenMessage.bClosed) {
        this.setKitchenMessage(MESSAGES.restaurantIsNowClose)
      }
    } else {
      await this.router.navigateByUrl(PAGES.tvClosed)
    }
  }
}
