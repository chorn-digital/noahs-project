import {ILocation} from "./model/ILocation";

export const LOCATIONS: ILocation [] = [
  {
    locationNo: 1,
    locationName: "DSB Roskilde",
    checked: false
  },
  {
    locationNo: 2,
    locationName: "MENY Herning",
    checked: false
  },
  {
    locationNo: 3,
    locationName: "MENY Bagsværd",
    checked: false
  },
  {
    locationNo: 4,
    locationName: "Coworking Noahs",
    checked: false
  }
]

export const LOCATION_INDEX = {
  Roskilde: 0,
  MenyHerning: 1,
  MenyBagsvaerd: 2,
  CoworkingNoahs: 3
}

export const LOCATION_NO = {
  Roskilde: 1,
  MenyHerning: 2,
  MenyBagsvaerd: 3,
  CoworkingNoahs: 4
}

export const LOCATION = {
  Roskilde: {
    locationNo: 1,
    locationName: "DSB Roskilde",
    checked: false
  },
  Herning: {
    locationNo: 2,
    locationName: "MENY Herning",
    checked: false
  },
  Bagsvaerd: {
    locationNo: 3,
    locationName: "MENY Bagsværd",
    checked: false
  },
  Coworking: {
    locationNo: 4,
    locationName: "Coworking Noahs",
    checked: false
  }
}
