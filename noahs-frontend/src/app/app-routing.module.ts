import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {EstimateTimeComponent} from "./pages/estimate-time/estimate-time.component";
import {LoginComponent} from "./pages/login/login.component";
import {ClosedCircleDesignComponent} from "./pages/tv/closed-circle-design/closed-circle-design.component";
import {ClosedComponent} from "./pages/tv/closed/closed.component";
import {OpeningComponent} from "./pages/tv/opening/opening.component";

const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: 'estimate-time',
    component: EstimateTimeComponent
  },
  {
    path: 'tv-closed-circle-design',
    component: ClosedCircleDesignComponent
  },
  {
    path: 'tv-closed',
    component: ClosedComponent
  },
  {
    path: 'tv-opening',
    component: OpeningComponent
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
