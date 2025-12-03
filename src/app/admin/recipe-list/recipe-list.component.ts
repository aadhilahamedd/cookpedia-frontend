import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent {

  recipeList: any = []
  dummyRecipe: any = []
  searchData: string = ""

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.getAllRecipe()
  }

  getAllRecipe() {
    this.api.getAllRecipeAPI().subscribe((res) => {
      console.log(res);
      this.dummyRecipe = res

      this.recipeList = res
    })
  }

  removeRecipe(id: string) {
    this.api.deleteRecipeApi(id).subscribe((res: any) => {
      this.getAllRecipe()
    })
  }

}
