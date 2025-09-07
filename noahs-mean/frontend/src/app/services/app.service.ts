import {Injectable} from '@angular/core';
import {STORAGE} from "../data/STORAGE";
import {ILocation} from "../data/model/ILocation";

@Injectable({
  providedIn: 'root'
})
export class AppService {

  constructor() {
  }

  login(location: ILocation) {
    localStorage.setItem(STORAGE.LOGIN_TOKEN, 'true')
    localStorage.setItem(STORAGE.LOCATION_NO, location.locationNo)
    localStorage.setItem(STORAGE.LOCATION_NAME, location.locationName)
  }

  logout() {
    localStorage.removeItem(STORAGE.LOGIN_TOKEN)
    localStorage.removeItem(STORAGE.LOCATION_NO)
    localStorage.removeItem(STORAGE.LOCATION_NAME)
  }

  getLocation(): ILocation {
    return {
      locationNo: Number(localStorage.getItem(STORAGE.LOCATION_NO)),
      locationName: localStorage.getItem(STORAGE.LOCATION_NAME),
      checked: true
    }
  }

  isLogin(): boolean {
    return localStorage.getItem(STORAGE.LOGIN_TOKEN) == 'true'
  }
}
