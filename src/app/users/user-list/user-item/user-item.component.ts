import { Component, input } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from "@angular/router";
import { User, UserImageUrl } from '../../../shared/models/user.model';
import { capitalizeFirstLetter } from '../../../shared/utils/form-error-message';

@Component({
  selector: 'app-user-item',
  imports: [RouterLinkActive, RouterLinkWithHref],
  templateUrl: './user-item.component.html',
  styleUrl: './user-item.component.css',
  standalone: true,
})
export class UserItemComponent {
  user = input.required<User>();
  userImageUrl = UserImageUrl;
  capitalizeFirstLetter = capitalizeFirstLetter;
}
