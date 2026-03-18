import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../models/user';
import { UserService } from '../../services/user-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-user-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-user-form.html',
  styleUrl: './add-user-form.css',
})
export class AddUserForm {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  showSuccess = signal(false);
  userForm = this.fb.group({
    username: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+$')]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(
          '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$',
        ),
      ],
    ],
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    age: ['', [Validators.required, Validators.min(18)]],
    gender: ['', [Validators.required, Validators.pattern('^(male|female)$')]],
    phone: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],

    image: [''],
    university: [''],
  });


  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.userForm.patchValue({
          image: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    const {
      username,
      password,
      firstName,
      lastName,
      email,
      age,
      gender,
      phone,
      image,
      university,
    } = this.userForm.value;
    if (this.userForm.valid) {
      const user: User = {
        username: username!,
        password: password!,
        firstName: firstName!,
        lastName: lastName!,
        email: email!,
        age: Number(age),
        gender: gender as 'female' | 'male',
        phone: phone!,
        image: image ?? '',
        university: university ?? '',
      };

      this.userForm.reset();
      this.userService.createUser(user).subscribe({
        next: (response) => {
          console.log(response);
          this.showSuccess.set(true);
          setTimeout(() => this.showSuccess.set(false), 3000);
        },
        error: (error) => {
          console.error(error);
        },
      });
      return;
    }
  }
}
