import {Component, OnInit} from '@angular/core';
import {select, Store} from "@ngrx/store";
import {AppState, selectAppState} from "../../state/app/app.state";
import {Router} from "@angular/router";
import {state} from "@angular/animations";

@Component({
  selector: 'app-body',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.scss']
})
export class BodyComponent implements OnInit {
  state$ = this.store.pipe(select(selectAppState))
  state: any

  constructor(
    private store: Store<AppState>,
    private router: Router
  ) {
    this.state$.subscribe(state => this.state = state)
  }

  async ngOnInit() {
    const login = localStorage.getItem('noahs-token')
    if (login == null) {
      await this.router.navigateByUrl('/')
    }
  }
}
