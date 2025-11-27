import { Component } from '@angular/core';
import { UserListComponent } from "./user-list/user-list.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-users',
  imports: [UserListComponent, RouterOutlet],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
  standalone: true,
})
export class UsersComponent {

}
