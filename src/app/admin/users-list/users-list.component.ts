import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent {

  userDetails: any = []

  constructor(private api: ApiService) {

  }

  ngOnInit() {
    this.viewAllUser()
  }


  viewAllUser() {
    this.api.viewAllUsersAPI().subscribe((res: any) => {
      this.userDetails = res

    })
  }

}
