import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { User, UserImageUrl } from '../../shared/models/user.model';
import { UsersService } from '../users.service';
import { LoaderComponent } from "../../shared/components/loader/loader.component";
import { ErrorMessageComponent } from "../../shared/components/error-message/error-message.component";
import { capitalizeFirstLetter } from '../../shared/utils/form-error-message';

@Component({
  selector: 'app-user-detail',
  imports: [LoaderComponent, ErrorMessageComponent],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css',
  standalone: true
})
export class UserDetailComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private usersService = inject(UsersService);
  userImageUrl = UserImageUrl;
  capitalizeFirstLetter = capitalizeFirstLetter;

  user = signal<User | null>(null);
  isLoading = signal<boolean>(true)
  errorMsg = signal<string>("")
  id!: number;

  loadUser(id: number) {
    this.usersService.getUserById(id).subscribe({
      next: (data) => {
        this.user.set(data)
        this.isLoading.set(false);
      }, error: (err) => {
        console.error("Error getting user by id", err);
        this.isLoading.set(false);
        this.errorMsg.set("Something wrong happened");
      }
    })
  }

  ngOnInit(): void {
    this.loadUser(Number(this.route.snapshot.paramMap.get("id")))
    this.route.params.subscribe((params: Params) => {
      this.user.set(null);
      this.isLoading.set(true);
      this.id = params["id"];
      this.loadUser(Number(this.route.snapshot.paramMap.get("id")))
    })

  }

  onDeleteUser() {
    this.usersService.deleteUserById(this.id).subscribe({
      next: () => {
        this.router.navigate(["/users"])
      }, error: (err) => {
        console.log("error deleting user by id", err)
        this.errorMsg.set("Something wrong happened");
      }
    })

  }
}
