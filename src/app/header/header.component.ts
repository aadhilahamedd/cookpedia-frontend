import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  isLoggedIn:boolean=false
  userName:string=""

  constructor(private router:Router){}

  ngOnInit(){
    if(sessionStorage.getItem("token")&& sessionStorage.getItem("user")){
      this.isLoggedIn=true
      this.userName=JSON.parse(sessionStorage.getItem("user")|| "").name
    }
    else{
      this.isLoggedIn=false
      this.userName=""
    }
  }
  logOut(){
    sessionStorage.clear()
    this.isLoggedIn=false
    this.userName=""
    this.router.navigateByUrl('/')
    
  }

}
