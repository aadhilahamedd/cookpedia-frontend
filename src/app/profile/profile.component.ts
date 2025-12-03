import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HeaderComponent, FooterComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

    profileImage: string = "https://cdn-icons-png.flaticon.com/512/72/72737.png"
  downloadedContent: any = []

  constructor(private api: ApiService) { }

  ngOnInit() {

    const user = JSON.parse(sessionStorage.getItem('user') || "")
    if (user.profile) {
      this.profileImage = user.profile
    }

    this.getDownloadedRecipe()

  }

  getDownloadedRecipe() {
    this.api.getDownloadedRecipeAPI().subscribe((res: any) => {
      this.downloadedContent = res
      console.log(this.downloadedContent);


    })
  }

  getFile(event: any) {
    let uploadFile = event.target.files[0]

    // Convert file into URL

    let fr = new FileReader()
    fr.readAsDataURL(uploadFile)
    fr.onload = (event: any) => {
      this.profileImage = event.target.result
      console.log(this.profileImage);
      
    }


  }

  updateUser() {
    this.api.updateUserProfileAPI({profileImage:this.profileImage}).subscribe((res: any) => {
      console.log(res);
      sessionStorage.removeItem('user')
      sessionStorage.setItem("user", JSON.stringify(res))
      this.profileImage = res.profile
      alert("Updated Successfully")
    })
  }

}
