import {AppState} from "./app.state";
import {LOCATIONS} from "../../data/LOCATIONS";

export const AppInit: AppState = {
  waitingTime: {hour: 0, min: 0},
  mon: {
    openHour: 8, openMin: 30, closeHour: 20, closeMin: 30
  },
  tue: {
    openHour: 8, openMin: 30, closeHour: 20, closeMin: 30
  },
  wed: {
    openHour: 8, openMin: 30, closeHour: 20, closeMin: 30
  },
  thu: {
    openHour: 8, openMin: 30, closeHour: 20, closeMin: 30
  },
  fri: {
    openHour: 8, openMin: 30, closeHour: 20, closeMin: 30
  },
  sat: {
    openHour: 8, openMin: 30, closeHour: 20, closeMin: 30
  },
  sun: {
    openHour: 8, openMin: 30, closeHour: 20, closeMin: 30
  },
  locations: LOCATIONS,
  location: LOCATIONS[0],
  login: null,
  isBagsvaerd: false
};
