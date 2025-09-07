import {createReducer, on} from '@ngrx/store';
import {AppInit} from "./app.init";

import {
  resetBagsvaerd,
  resetLogin, setBagsvaerd,
  setFri, setLocation, setLogin,
  setMon, setRefreshTime, setSat, setSun, setThu, setTue,
  setWaitingTime, setWed

} from './app.actions';

export const appReducer = createReducer(
  AppInit,

  on(setBagsvaerd, (state, data) => ({
    ...state,
    isBagsvaerd: true
  })),

  on(resetBagsvaerd, (state, data) => ({
    ...state,
    isBagsvaerd: false
  })),

  on(setRefreshTime, (state, data) => ({
    ...state,
    waitingTime: data.waitingTime,
    mon: data.mon,
    tue: data.mon,
    wed: data.mon,
    thu: data.mon,
    fri: data.mon,
    sat: data.mon,
    sun: data.mon
  })),

  on(setWaitingTime, (state, data) => ({
    ...state,
    waitingTime: data.waitingTime
  })),

  on(setMon, (state, data) => ({
    ...state,
    mon: data.mon
  })),

  on(setTue, (state, data) => ({
    ...state,
    tue: data.tue
  })),

  on(setWed, (state, data) => ({
    ...state,
    wed: data.wed
  })),

  on(setThu, (state, data) => ({
    ...state,
    thu: data.thu
  })),

  on(setFri, (state, data) => ({
    ...state,
    fri: data.fri
  })),

  on(setSat, (state, data) => ({
    ...state,
    sat: data.sat
  })),

  on(setSun, (state, data) => ({
    ...state,
    sun: data.sun
  })),

  on(setLocation, (state, data) => ({
    ...state,
    location: data.location
  })),

  on(setLogin, (state) => ({
    ...state,
    login: true
  })),

  on(resetLogin, (state) => ({
    ...state,
    login: false
  })),
);
