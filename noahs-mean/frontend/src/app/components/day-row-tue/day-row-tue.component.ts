import {Component, OnInit} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {TIME} from "../../data/TIME";
import {Router} from "@angular/router";
import {IOpenHour} from "../../data/model/IOpenHour";
import {setMon, setTue} from "../../state/app/app.actions";
import {IData} from "../../data/model/IData";
import {NOAH_ITEM} from "../../data/NOAH_ITEM";
import {ApiService} from "../../services/api.service";
import {WEEKDAY, WEEKDAY_NAME} from "../../data/WEEKDAY";

@Component({
  selector: 'app-day-row-tue',
  templateUrl: './day-row-tue.component.html',
  styleUrls: ['./day-row-tue.component.scss']
})
export class DayRowTueComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any
  time = TIME
  openHour: any
  openMin: any
  closeHour: any
  closeMin: any
  isTodayActive: boolean = new Date().getDay() == WEEKDAY.TUE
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

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private apiService: ApiService
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  weekDayName = WEEKDAY_NAME

  async ngOnInit() {
    await this.refreshData()
    this.updateTime()
    this.updateStateTime()
  }

  updateTime() {
    this.openHour = this.state.app.tue.openHour
    this.openMin = this.state.app.tue.openMin
    this.closeHour = this.state.app.tue.closeHour
    this.closeMin = this.state.app.tue.closeMin
  }

  async changeOpenHour(e: any) {
    this.openHour = parseInt(e.target.value)
    const dayHour: IOpenHour = {
      openHour: this.openHour,
      openMin: this.openMin,
      closeHour: this.closeHour,
      closeMin: this.closeMin
    }
    this.store.dispatch(setTue({tue: dayHour}))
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
    this.store.dispatch(setTue({tue: dayHour}))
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
    this.store.dispatch(setTue({tue: dayHour}))
    await this.saveOpenHours()
    this.updateStateTime()
  }

  async changeCloseMin(e: any) {
    this.closeMin = parseInt(e.target.value)
    const dayHour: IOpenHour = {
      openHour: this.openHour,
      openMin: this.openMin,
      closeHour: this.closeHour,
      closeMin: this.closeMin
    }
    this.store.dispatch(setTue({tue: dayHour}))
    await this.saveOpenHours()
    this.updateStateTime()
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
      this.store.dispatch(setTue({
        tue: {
          openHour: refresh.data.tue.open_hour,
          openMin: refresh.data.tue.open_min,
          closeHour: refresh.data.tue.close_hour,
          closeMin: refresh.data.tue.close_min
        }
      }))
    }
  }

  async saveOpenHours() {
    const data = {
      location_no: this.state.app.location.locationNo,
      item_no: NOAH_ITEM.Tue,
      open_hour: this.state.app.tue.openHour,
      open_min: this.state.app.tue.openMin,
      close_hour: this.state.app.tue.closeHour,
      close_min: this.state.app.tue.closeMin,
    }

    await this.apiService.updateTimeSheet(data)
  }
}
