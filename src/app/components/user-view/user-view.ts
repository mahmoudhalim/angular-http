import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user';
import { Subscription } from 'rxjs';
import { UserCard } from '../user-card/user-card';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-user-view',
  imports: [UserCard, RouterLink],
  templateUrl: './user-view.html',
  styleUrl: './user-view.css',
})
export class UserView implements OnInit, OnDestroy {
  userService = inject(UserService);
  users = signal<User[]>([]);
  usersSubscription!: Subscription;
  ngOnInit(): void {
    this.usersSubscription = this.userService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  ngOnDestroy(): void {
    this.usersSubscription.unsubscribe();
  }
}
