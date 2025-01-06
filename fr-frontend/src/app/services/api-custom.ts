import { ApiHelperService } from './api-helper.service'
import { Injectable } from '@angular/core'
import { User } from '../../utils/types'

@Injectable({ providedIn: 'root' })
export class ApiCustom {
  constructor(private api: ApiHelperService) {}

  public getRoleLoggedUser(userId: number, assoId: number): Promise<string> {
    return new Promise((resolve, reject) => {
      this.api
        .get({ endpoint: `/roles/${userId}/${assoId}` })
        .then(response => {
          resolve(response.name)
        })
        .catch(error => {
          reject(error)
        })
    })
  }

  public getUserInfo(userId: number): Promise<User> {
    return new Promise((resolve, reject) => {
      this.api
        .get({ endpoint: `/users/${userId}` })
        .then(response => {
          resolve(response)
        })
        .catch(error => {
          reject(error)
        })
    })
  }
}
