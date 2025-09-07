import {Component, OnInit} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {Router} from "@angular/router";
import {TIME} from "../../data/TIME";
import {setWaitingTime} from "../../state/app/app.actions";
import {IWaitingTime} from "../../data/model/IWaitingTime";
import {IData} from "../../data/model/IData";
import {NOAH_ITEM} from "../../data/NOAH_ITEM";
import {ApiService} from "../../services/api.service";

@Component({
  selector: 'app-waiting-time',
  templateUrl: './waiting-time.component.html',
  styleUrls: ['./waiting-time.component.scss']
})
export class WaitingTimeComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any
  time = TIME
  waitingHour: any
  waitingMin: any

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private apiService: ApiService
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  async ngOnInit() {
    await this.refreshWaitingTime()
    this.waitingHour = this.state.app.waitingTime.hour
    this.waitingMin = this.state.app.waitingTime.min
  }

  changeHour(e: any) {
    this.waitingHour = parseInt(e.target.value)
    const waitingTime: IWaitingTime = {hour: this.waitingHour, min: this.waitingMin}
    this.store.dispatch(setWaitingTime({
      waitingTime
    }))
  }

  changeMin(e: any) {
    this.waitingMin = parseInt(e.target.value)
    const waitingTime: IWaitingTime = {hour: this.waitingHour, min: this.waitingMin}
    this.store.dispatch(setWaitingTime({
      waitingTime
    }))
  }

  isPositive(value: any, step: any) {
    return value - step > -1;
  }

  isMinute(value: any, step: any) {
    return value + step < 60;
  }

  isHour(value: any, step: any) {
    return value + step < 24;
  }

  async refreshWaitingTime() {
    const refresh = await this.apiService.getDataByLocation()

    this.store.dispatch(setWaitingTime({
      waitingTime: {
        hour: refresh.data.waitingTime.open_hour,
        min: refresh.data.waitingTime.open_min
      }
    }))
  }
}
