import {Component, Inject, OnInit} from '@angular/core';
import {PAGES} from "../../../data/PAGES";
import {Router} from "@angular/router";
import {IData} from "../../../model/IData";
import {NOAH_ITEM} from "../../../data/NOAH_ITEM";
import {
  setFri,
  setLocation,
  setMon, setRefreshTime,
  setSat,
  setSun,
  setThu,
  setTue,
  setWaitingTime,
  setWed
} from "../../../state/app/app.actions";
import {WEEKDAY, WEEKDAY_NAME} from "../../../data/WEEKDAY";
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../../state/app/app.state";
import {ApiService} from "../../../services/api.service";
import {AppService} from "../../../services/app.service";
import {ILocation} from "../../../model/ILocation";
import {DOCUMENT} from "@angular/common";
import {MESSAGE} from "../../../data/MESSAGE";

@Component({
  selector: 'app-with-circle',
  templateUrl: './closed-circle-design.component.html',
  styleUrls: ['./closed-circle-design.component.scss']
})
export class ClosedCircleDesignComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any
  isMon: boolean = new Date().getDay() == WEEKDAY.MON
  isTue: boolean = new Date().getDay() == WEEKDAY.TUE
  isWed: boolean = new Date().getDay() == WEEKDAY.WED
  isThu: boolean = new Date().getDay() == WEEKDAY.THU
  isFri: boolean = new Date().getDay() == WEEKDAY.FRI
  isSat: boolean = new Date().getDay() == WEEKDAY.SAT
  isSun: boolean = new Date().getDay() == WEEKDAY.SUN

  image = {
    logo: "/assets/images/logo.png",
    circle: "/assets/images/Circle-NOAHS_Opening-Times.png",
  }
  pages = PAGES
  kitchenMessage = {
    bDisplay: false,
    bClosed: false,
    message: "",
    afterClosed1: `${MESSAGE.weAreClose.Danish}`,
    afterClosed2: `${MESSAGE.contactTeamMessage.Danish}`
  }
  message = MESSAGE
  weekDayName = WEEKDAY_NAME

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private apiService: ApiService,
    private appService: AppService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  ngOnInit(): void {
    const location: ILocation = this.appService.getLocation()
    this.store.dispatch(setLocation({location: location}))

    setInterval(async () => {
      if (!this.appService.isLogin()) window.location.replace('/')

      await this.refreshWaitingTime()
      await this.setKitchenAlertMessage()
    }, 1000)
  }

  async gotoEstimateTime() {
    await this.router.navigateByUrl(PAGES.estimatedTime)
  }

  async refreshWaitingTime() {
    const refresh = await this.apiService.getDataByLocation()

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
          this.state.app.thu.closeHour, this.state.app.thu,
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

  isOpenHour = (totalCurMin: any, openHour: any, openMin: any) => {
    const totalOpenMin = openHour * 60 + openMin
    const openMinDiff = totalCurMin - totalOpenMin
    return openMinDiff >= 0
  }

  isClosedHour = (totalCurMin: any, closeHour: any, closeMin: any) => {
    const totalCloseMin = closeHour * 60 + closeMin
    const closedMinDiff = totalCurMin - totalCloseMin

    return closedMinDiff >= 15;
  }

  resetKitchenMessage = () => {
    this.kitchenMessage.bDisplay = false
    this.kitchenMessage.bClosed = false
    this.kitchenMessage.message = ""
  }

  setKitchenMessage = (MESSAGES: any) => {
    this.kitchenMessage.bDisplay = true
    this.kitchenMessage.bClosed = true
    this.kitchenMessage.afterClosed1 = MESSAGES.afterClosed1
    this.kitchenMessage.afterClosed2 = MESSAGES.afterClosed2
  }

  async setMessage(totalCurMin: any, closeHour: any, closeMin: any, openHour: any, openMin: any) {
    const closeHourFormat = closeHour.toString().padStart(2, '0')
    const closeMinFormat = closeMin.toString().padStart(2, '0')

    const MESSAGES = {
      goingToClose: `${MESSAGE.restaurantIsAboutToClose.Danish} (${closeHourFormat}:${closeMinFormat})`,
      close: `${MESSAGE.restaurantIsNowClose.Danish}`,
      afterClosed1: `${MESSAGE.weAreClose.Danish}`,
      afterClosed2: `${MESSAGE.contactTeamMessage.Danish}`
    }

    this.resetKitchenMessage()

    if (this.isOpenHour(totalCurMin, openHour, openMin)) {
      if (this.isClosedHour(totalCurMin, closeHour, closeMin)) {
        this.setKitchenMessage(MESSAGES)
      } else {
        await this.gotoTvOpening()
      }
    } else {
      this.setKitchenMessage(MESSAGES)
    }
  }

  async gotoTvOpening() {
    await this.router.navigateByUrl(PAGES.tvOpening)
  }
}
