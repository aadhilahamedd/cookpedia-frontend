import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent,FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

allRecipe: any = []
  constructor(private api:ApiService){}

  ngOnInit(){
    this.getRecipe()
  }

  getRecipe(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.allRecipe=res.slice(0,6)
      console.log(this.allRecipe);
      
    })
  }  
}
