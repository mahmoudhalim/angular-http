import { Component, inject, Input, signal, ViewChild, ElementRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../models/user';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-user-card',
  imports: [RouterLink],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard {
  private userService = inject(UserService);
  @Input() user!: User;
  @ViewChild('userModal') userModal!: ElementRef<HTMLDialogElement>;
  defaultImage = 'https://dummyjson.com/icon/jacksone/128';
  showModal = signal(false);

  openModal() {
    this.userModal?.nativeElement.showModal();
  }

  closeModal() {
    this.userModal?.nativeElement.close();
  }

  deleteUser() {
    this.userService.deleteUser(this.user.id!).subscribe({
      next: (response) => {
        console.log("User deleted");
      },
      error: (error) => {
        console.error(error);
      },
    })
  }
}
