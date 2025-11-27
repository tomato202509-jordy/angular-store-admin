import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { UsersService } from '../users.service';
import { User } from '../../shared/models/user.model';
import { ActivatedRoute, Router } from '@angular/router';
import { UserItemComponent } from './user-item/user-item.component';

@Component({
  selector: 'app-user-list',
  imports: [UserItemComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
  standalone: true
})
export class UserListComponent implements OnInit {
  private usersService = inject(UsersService)
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  users = this.usersService.users
  isLoading = signal<boolean>(true);
  errorMsg = signal<string>("");

  ngOnInit(): void {
    this.usersService.getAllUsers().subscribe({
      next: () => this.isLoading.set(false),
      error: (err) => {
        console.error("Error getting all users", err);
        this.isLoading.set(false);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }

}
