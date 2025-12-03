import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-saved-recipe',
  standalone: true,
  imports: [HeaderComponent,FooterComponent,RouterLink],
  templateUrl: './saved-recipe.component.html',
  styleUrl: './saved-recipe.component.css'
})
export class SavedRecipeComponent {

  savedRecipe:any=[]

  constructor(private ar:ActivatedRoute,private api:ApiService){}

  ngOnInit(){
    this.getSavedRecipe()
  }

  getSavedRecipe(){
    this.api.getSavedRecipeAPI().subscribe((res:any)=>{
      console.log(res);

      this.savedRecipe=res
      
    })
  }

}
