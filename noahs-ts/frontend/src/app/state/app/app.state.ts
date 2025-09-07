import {IOpenHour} from "../../model/IOpenHour";
import {IWaitingTime} from "../../model/IWaitingTime";
import {ILocation} from "../../model/ILocation";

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
    login: any
}

export const selectAppState = (state: AppState) => state
