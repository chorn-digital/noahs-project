import {Component, OnInit} from '@angular/core';
import {ThemePalette} from "@angular/material/core";
import {MatProgressBarModule, ProgressBarMode} from "@angular/material/progress-bar";
import {MatCardModule} from "@angular/material/card";
import {MatRadioModule} from "@angular/material/radio";
import {FormsModule} from "@angular/forms";
import {NgIf} from "@angular/common";
import {MatSliderModule} from "@angular/material/slider";
import {NOAH_ITEM} from "../../data/NOAH_ITEM";
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {Router} from "@angular/router";
import {ApiService} from "../../services/api.service";
import {setWaitingTime} from "../../state/app/app.actions";

@Component({
  selector: 'app-waiting-time-progress-bar',
  templateUrl: './waiting-time-progress-bar.component.html',
  styleUrls: ['./waiting-time-progress-bar.component.scss'],
  standalone: true,
  imports: [
    MatCardModule,
    MatRadioModule,
    FormsModule,
    NgIf,
    MatSliderModule,
    MatProgressBarModule,
  ],
})
export class WaitingTimeProgressBarComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any

  color: ThemePalette = 'primary';
  mode: ProgressBarMode = 'determinate';
  MAX = 40;
  MIN = 5 * 100 / this.MAX;
  value = 0;
  estimateTime: any
  initial = false
  counter = 0

  constructor(
    private store: Store<AppState>,
    private router: Router,
    private apiService: ApiService,) {

    this.state$.subscribe(state => this.state = state)
  }

  async ngOnInit() {
    await this.refreshWaitingTime()
    this.estimateTime = this.state.app.waitingTime.min
    this.value = Math.floor(this.estimateTime / (this.MAX / 100) - this.MIN)
    this.initial = true
  }

  async saveWaitingTime() {
    const data = {
      location_no: this.state.app.location.locationNo,
      item_no: NOAH_ITEM.WaitingTime,
      open_hour: -1,
      open_min: this.estimateTime,
      close_hour: -1,
      close_min: -1,
    }

    await this.apiService.updateTimeSheet(data);
  }

  async refreshWaitingTime() {
    const refresh = await this.apiService.getDataByLocation()
    if (refresh.status == 200) {
      this.store.dispatch(setWaitingTime({
        waitingTime: {
          hour: refresh.data.waitingTime.open_hour,
          min: refresh.data.waitingTime.open_min
        }
      }))
    }
  }

  async changeEstimateTime() {
    this.estimateTime = Math.floor((this.value + this.MIN) * this.MAX / 100)

    if (this.estimateTime != this.state.app.waitingTime.min) {
      await this.saveWaitingTime()

      this.store.dispatch(setWaitingTime({
        waitingTime: {
          hour: -1,
          min: this.estimateTime
        }
      }))
    }
  }
}
