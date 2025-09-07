import {createAction, props} from '@ngrx/store';
import {IWaitingTime} from "../../data/model/IWaitingTime";
import {IOpenHour} from "../../data/model/IOpenHour";
import {ILocation} from "../../data/model/ILocation";

export const setBagsvaerd = createAction(
  '[App] setBagsvaerd'
);
export const resetBagsvaerd = createAction(
  '[App] resetBagsvaerd'
);
export const setRefreshTime = createAction(
  '[App] setWaitingTime',
  props<{
    waitingTime: IWaitingTime,
    mon: IOpenHour,
    tue: IOpenHour,
    wed: IOpenHour,
    thu: IOpenHour,
    fri: IOpenHour,
    sat: IOpenHour,
    sun: IOpenHour,
  }>()
);
export const setWaitingTime = createAction(
  '[App] setWaitingTime',
  props<{ waitingTime: IWaitingTime }>()
);
export const setMon = createAction(
  '[App] setMon',
  props<{ mon: IOpenHour }>()
);
export const setTue = createAction(
  '[App] setTue',
  props<{ tue: IOpenHour }>()
);
export const setWed = createAction(
  '[App] setWed',
  props<{ wed: IOpenHour }>()
);
export const setThu = createAction(
  '[App] setThu',
  props<{ thu: IOpenHour }>()
);
export const setFri = createAction(
  '[App] setFri',
  props<{ fri: IOpenHour }>()
);
export const setSat = createAction(
  '[App] setSat',
  props<{ sat: IOpenHour }>()
);
export const setSun = createAction(
  '[App] setSun',
  props<{ sun: IOpenHour }>()
);
export const setLocation = createAction(
  '[App] setLocation',
  props<{ location: ILocation }>()
);
export const setLogin = createAction(
  '[App] setLogin'
);
export const resetLogin = createAction(
  '[App] resetLogin'
);
