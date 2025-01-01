
  
export class User {
    constructor(
      public id: number,
      public username: string,
      public password: string,
      public lastname: string,
      public firstname: string,
      public birth: Date,
      public age?: number
    ) {}
  }
  export interface Minute {
    id:number
    content:string
    date:string,
    voters:User[]
  }
  
  export interface Member {
    id:number
    name:string,
    user:User
  }