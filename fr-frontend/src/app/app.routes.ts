import { Routes } from '@angular/router'
import { UsersListComponent } from './users-list/users-list.component'
import { UserProfileComponent } from './user-profile/user-profile.component'
import { AssociationsListComponent } from './associations-list/associations-list.component'
import { LoginComponent } from './login/login.component'
import { AddUserComponent } from './add-user/add-user.component'
import { AddAssociationComponent } from './add-association/add-association.component'
import { ModifyProfileComponent } from './modify-profile/modify-profile.component'

import { MinutesComponent as AssociationMinutesComponent } from './association/minutes/minutes.component'
import { UserDetailsComponent } from './user-details/user-details.component'
import { UsersComponent as AssociationUsersComponent } from './association/users/users.component'
import { LayoutComponent as AssociationLayoutComponent } from './association/layout/layout.component'

export const routes: Routes = [
  { path: 'home', component: UsersListComponent },
  { path: 'users', component: UsersListComponent },
  { path: 'add-user', component: AddUserComponent },
  { path: 'add-association', component: AddAssociationComponent },
  { path: 'profile', component: UserProfileComponent },
  { path: 'modify-profile', component: ModifyProfileComponent },
  { path: 'associations', component: AssociationsListComponent },
  { path: 'users/:id', component: UserDetailsComponent },
  {
    path: 'associations/:id',
    component: AssociationLayoutComponent,
    children: [
      { path: '', component: AssociationMinutesComponent },
      { path: 'minutes', component: AssociationMinutesComponent },
      { path: 'users', component: AssociationUsersComponent },
    ],
  },
  { path: 'login', component: LoginComponent },
]
