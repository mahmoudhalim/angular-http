import { Routes } from '@angular/router';
import { UserView } from './components/user-view/user-view';
import { AddUserForm } from './components/add-user-form/add-user-form';
import { EditUserForm } from './components/edit-user-form/edit-user-form';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'users', component: UserView, title: 'Users' },
  { path: 'add-user', component: AddUserForm, title: 'Add User' },
  { path: 'edit-user/:id', component: EditUserForm, title: 'Edit User' },
];
