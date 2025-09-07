import {Component, OnInit} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {ILocation} from "../../data/model/ILocation";
import {LOCATION_INDEX, LOCATIONS} from "../../data/LOCATIONS";

@Component({
  selector: 'app-body',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.scss']
})
export class BodyComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any
  locationBagsvaerd: ILocation = LOCATIONS[LOCATION_INDEX.MenyBagsvaerd]

  constructor(
    private store: Store<AppState>
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  async ngOnInit() {
    // Disabled login to support Bagsvaerd
    // const login = localStorage.getItem('noahs-token')
    // if (login == null) {
    //   await this.router.navigateByUrl('/')
    // }
  }
}
