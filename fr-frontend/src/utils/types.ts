export interface User {
  id: number,
  username: string,
  password: string,
  lastname: string,
  firstname: string,
  birth: Date,
  age?: number
}

export interface Minute {
  id: number
  content: string
  date: string
  voters: User[]
}

export interface Member {
  id: number
  name: string
  user: User
}

export interface UserToken {
  username: string
  id: number
  iat: number
  exp: number
}
