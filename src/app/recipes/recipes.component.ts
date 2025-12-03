import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { Router, RouterLink } from "@angular/router";
import { ApiService } from '../services/api.service';
import { SearchPipe } from '../pipes/search.pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';


@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, RouterLink,SearchPipe,FormsModule,NgxPaginationModule],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent {
  allRecipe: any = []
  dummyAllRecipe: any = []
  cuisineArray: any = []
  mealType: any = []
  searchData: string = ""
  p: number = 1;

  constructor(private api: ApiService, private router: Router) { }

  ngOnInit() {
    this.getRecipe()
  }

  getRecipe() {
    this.api.getAllRecipeAPI().subscribe((res: any) => {
      this.allRecipe = res
      this.dummyAllRecipe = res
      console.log(this.allRecipe);
      res.forEach((item: any) => {
        !this.cuisineArray.includes(item.cuisine) && this.cuisineArray.push(item.cuisine)
      })
      console.log(this.cuisineArray);

      res.forEach((item: any) => {
        item.mealType.forEach((meal:string)=>{
          !this.mealType.includes(meal) && this.mealType.push(meal)
        })
        console.log(this.mealType);

      })

    })
  }
  
  filterRecipe(key: string, value: string) {
  this.allRecipe = this.dummyAllRecipe.filter((item:any)=> item[key].includes(value))

  }
  viewRecipe(recipeId: string) {
    if (sessionStorage.getItem("token")) {
      this.router.navigateByUrl(`/recipe/${recipeId}/view`)
    }
    else {
      alert("plase login to explor our site")
    }
  }
}
