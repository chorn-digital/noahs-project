import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {EstimateTimeComponent} from "./pages/estimate-time/estimate-time.component";
import {LoginComponent} from "./pages/login/login.component";
import {ClosedComponent} from "./pages/tv/opening/closed/closed.component";
import {OpeningComponent} from "./pages/tv/opening/opening.component";
import {ClosedVerticalComponent} from "./pages/tv/opening-vertical/closed-vertical/closed-vertical.component";
import {OpeningVerticalComponent} from "./pages/tv/opening-vertical/opening-vertical.component";
import {BagsvaerdComponent} from "./pages/tv/bagsvaerd/bagsvaerd.component";
import {BagsvaerdClosedComponent} from "./pages/tv/bagsvaerd/bagsvaerd-closed/bagsvaerd-closed.component";
import {PAGES} from "./data/PAGES";
import {RoskildeComponent} from "./pages/tv/roskilde/roskilde.component";
import {RoskildeClosedComponent} from "./pages/tv/roskilde/roskilde-closed/roskilde-closed.component";
import {HerningComponent} from "./pages/tv/herning/herning.component";
import {HerningClosedComponent} from "./pages/tv/herning/herning-closed/herning-closed.component";
import {CoworkingComponent} from "./pages/tv/coworking/coworking.component";
import {CoworkingClosedComponent} from "./pages/tv/coworking/coworking-closed/coworking-closed.component";

const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: PAGES.estimatedTime,
    component: EstimateTimeComponent
  },
  {
    path: PAGES.tvClosed,
    component: ClosedComponent
  },
  {
    path: PAGES.tvOpening,
    component: OpeningComponent
  },
  {
    path: PAGES.tvClosedVertical,
    component: ClosedVerticalComponent
  },
  {
    path: PAGES.tvOpeningVertical,
    component: OpeningVerticalComponent
  },
  {
    path: PAGES.roskilde,
    component: RoskildeComponent
  },
  {
    path: PAGES.roskildeClosed,
    component: RoskildeClosedComponent
  },
  {
    path: PAGES.herning,
    component: HerningComponent
  },
  {
    path: PAGES.herningClosed,
    component: HerningClosedComponent
  },
  {
    path: PAGES.bagsvaerd,
    component: BagsvaerdComponent
  },
  {
    path: PAGES.bagsvaerdClosed,
    component: BagsvaerdClosedComponent
  },
  {
    path: PAGES.coworking,
    component: CoworkingComponent
  },
  {
    path: PAGES.coworkingClosed,
    component: CoworkingClosedComponent
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
