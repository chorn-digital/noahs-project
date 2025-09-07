import {Injectable} from '@angular/core';
import axios from 'axios'
import {environment} from "../../environments/environment";
import {IUpdateTime} from "../model/IUpdateTime";
import {ILocation} from "../model/ILocation";
import {LOCATION_INDEX, LOCATIONS} from "../data/LOCATIONS";
import {STORAGE} from "../data/STORAGE";

const headers = {
  headers: {
    'Content-Type': 'application/json'
  }
}

export const handleResponse: any = (response: any) => {
  return {
    status: response.status,
    data: response.data
  }
}

export const handleError: any = (error: any) => {
  return {
    status: error.response.status,
    data: error.response.data
  }
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  Axios: any
  endpoints = {
    baseURL: '/api',
    roskilde: '/api/roskilde',
    menyBagsaerd: '/api/menyBagsaerd',
    menyHerning: '/api/menyHerning',
    coworkingNoahs: '/api/coworkingNoahs',
    updateTimeSheet: '/api/updateTimeSheet'
  }

  constructor() {
    this.Axios = axios.create({
      baseURL: environment.BASE_URL,
    })
  }

  getLocation(): ILocation {
    return {
      locationNo: Number(localStorage.getItem(STORAGE.LOCATION_NO)),
      locationName: localStorage.getItem(STORAGE.LOCATION_NAME),
      checked: true
    }
  }

  async getDataByLocation() {
    const location: ILocation = this.getLocation()

    switch (location.locationNo) {
      case LOCATION_INDEX.Roskilde:
        return await this.getRoskilde()

      case LOCATION_INDEX.MenyBagsvaerd:
        return await this.getMenyBagsaerd()

      case LOCATION_INDEX.MenyHerning:
        return await this.getMenyHerning()

      case LOCATION_INDEX.CoworkingNoahs:
        return await this.getCoworkingNoahs()

      default:
        return null
    }
  }

  async getRoskilde() {
    return await this.Axios.get(this.endpoints.roskilde)
      .then(handleResponse)
      .catch(handleError)
  }

  async getMenyBagsaerd() {
    return await this.Axios.get(this.endpoints.menyBagsaerd)
      .then(handleResponse)
      .catch(handleError)
  }

  async getMenyHerning() {
    return await this.Axios.get(this.endpoints.menyHerning)
      .then(handleResponse)
      .catch(handleError)
  }

  async getCoworkingNoahs() {
    return await this.Axios.get(this.endpoints.coworkingNoahs)
      .then(handleResponse)
      .catch(handleError)
  }

  async updateTimeSheet(data: IUpdateTime) {
    return await this.Axios.post(this.endpoints.updateTimeSheet, data, headers)
  }
}
