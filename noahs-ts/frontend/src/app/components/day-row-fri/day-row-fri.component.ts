import {Component, OnInit} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {TIME} from "../../data/TIME";
import {Router} from "@angular/router";
import {IOpenHour} from "../../model/IOpenHour";
import {setFri, setMon, setSat, setSun, setThu, setTue, setWed} from "../../state/app/app.actions";
import {IData} from "../../model/IData";
import {NOAH_ITEM} from "../../data/NOAH_ITEM";
import {ApiService} from "../../services/api.service";
import {WEEKDAY, WEEKDAY_NAME} from "../../data/WEEKDAY";

@Component({
  selector: 'app-day-row-fri',
  templateUrl: './day-row-fri.component.html',
  styleUrls: ['./day-row-fri.component.scss']
})
export class DayRowFriComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any
  time = TIME
  openHour: any
  openMin: any
  closeHour: any
  closeMin: any
  isTodayActive: boolean = new Date().getDay() == WEEKDAY.FRI
  time1 = {
    hour: 0,
    min: 0
  }
  time2 = {
    hour: 0,
    min: 0
  }
  time3 = {
    hour: 0,
    min: 0
  }
  weekDayName = WEEKDAY_NAME

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private apiService: ApiService
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  async ngOnInit() {
    await this.refreshData()
    this.updateTime()
    this.updateStateTime()
  }

  updateTime() {
    this.openHour = this.state.app.fri.openHour
    this.openMin = this.state.app.fri.openMin
    this.closeHour = this.state.app.fri.closeHour
    this.closeMin = this.state.app.fri.closeMin
  }

  async changeOpenHour(e: any) {
    this.openHour = parseInt(e.target.value)
    const dayHour: IOpenHour = {
      openHour: this.openHour,
      openMin: this.openMin,
      closeHour: this.closeHour,
      closeMin: this.closeMin
    }
    this.store.dispatch(setFri({fri: dayHour}))
    await this.saveOpenHours()
  }

  async changeOpenMin(e: any) {
    this.openMin = parseInt(e.target.value)
    const dayHour: IOpenHour = {
      openHour: this.openHour,
      openMin: this.openMin,
      closeHour: this.closeHour,
      closeMin: this.closeMin
    }
    this.store.dispatch(setFri({fri: dayHour}))
    await this.saveOpenHours()
  }

  async changeCloseHour(e: any) {
    this.closeHour = parseInt(e.target.value)
    const dayHour: IOpenHour = {
      openHour: this.openHour,
      openMin: this.openMin,
      closeHour: this.closeHour,
      closeMin: this.closeMin
    }
    this.store.dispatch(setFri({fri: dayHour}))
    this.updateStateTime()
    await this.saveOpenHours()
  }

  async changeCloseMin(e: any) {
    this.closeMin = parseInt(e.target.value)
    const dayHour: IOpenHour = {
      openHour: this.openHour,
      openMin: this.openMin,
      closeHour: this.closeHour,
      closeMin: this.closeMin
    }
    this.store.dispatch(setFri({fri: dayHour}))
    this.updateStateTime()
    await this.saveOpenHours()
  }


  updateStateTime() {
    if (this.closeMin < 15) {
      this.time1.hour = this.closeHour - 1
      this.time1.min = 45
      this.time2.hour = this.closeHour
      this.time2.min = this.closeMin
      this.time3.hour = this.closeHour
      this.time3.min = this.closeMin + 15
    } else if (this.closeMin < 45) {
      this.time1.hour = this.closeHour
      this.time1.min = this.closeMin - 15
      this.time2.hour = this.closeHour
      this.time2.min = this.closeMin
      this.time3.hour = this.closeHour
      this.time3.min = this.closeMin + 15
    } else {
      this.time1.hour = this.closeHour
      this.time1.min = this.closeMin - 15
      this.time2.hour = this.closeHour
      this.time2.min = this.closeMin
      this.time3.hour = this.closeHour + 1
      this.time3.min = 0
    }
  }

  async refreshData() {
    const refresh = await this.apiService.getDataByLocation()
    if (refresh.status == 200) {
      this.store.dispatch(setFri({
        fri: {
          openHour: refresh.data.fri.open_hour,
          openMin: refresh.data.fri.open_min,
          closeHour: refresh.data.fri.close_hour,
          closeMin: refresh.data.fri.close_min
        }
      }))
    }
  }

  async saveOpenHours() {
    const data = {
      location_no: this.state.app.location.locationNo,
      item_no: NOAH_ITEM.Fri,
      open_hour: this.state.app.fri.openHour,
      open_min: this.state.app.fri.openMin,
      close_hour: this.state.app.fri.closeHour,
      close_min: this.state.app.fri.closeMin,
    }

    await this.apiService.updateTimeSheet(data)
  }
}
