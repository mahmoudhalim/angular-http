import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../models/user';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-edit-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-user-form.html',
  styleUrl: './edit-user-form.css',
})
export class EditUserForm implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  showSuccess = signal(false);
  userId!: number;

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

  ngOnInit() {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadUser();
  }

  loadUser() {
    this.userService.getUser(this.userId).subscribe({
      next: (user) => {
        this.userForm.patchValue({
          username: user.username,
          password: user.password,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          age: String(user.age),
          gender: user.gender,
          phone: user.phone,
          image: user.image,
          university: user.university,
        });
      },
      error: (error) => {
        console.error('Error loading user:', error);
      },
    });
  }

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
        id: this.userId,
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

      this.userService.updateUser(user).subscribe({
        next: (response) => {
          console.log('User updated:', response);
          this.showSuccess.set(true);
          setTimeout(() => {
            this.showSuccess.set(false);
            this.router.navigate(['/users']);
          }, 2000);
        },
        error: (error) => {
          console.error(error);
        },
      });
      this.router.navigate(['/users']);
      return;
    }

  }

  onCancel() {
    this.router.navigate(['/users']);
  }
}
