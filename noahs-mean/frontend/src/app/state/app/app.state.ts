import {IOpenHour} from "../../data/model/IOpenHour";
import {IWaitingTime} from "../../data/model/IWaitingTime";
import {ILocation} from "../../data/model/ILocation";

export interface AppState {
  waitingTime: IWaitingTime,
  mon: IOpenHour,
  tue: IOpenHour,
  wed: IOpenHour,
  thu: IOpenHour,
  fri: IOpenHour,
  sat: IOpenHour,
  sun: IOpenHour,
  locations: ILocation[],
  location: ILocation,
  login: any,
  isBagsvaerd: boolean
}

export const selectAppState = (state: AppState) => state
