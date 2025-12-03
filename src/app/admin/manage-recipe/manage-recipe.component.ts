import { Component, Input } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { RecipeModel } from '../models/RecipeModel';

@Component({
  selector: 'app-manage-recipe',
  templateUrl: './manage-recipe.component.html',
  styleUrl: './manage-recipe.component.css'
})
export class ManageRecipeComponent {

    @Input() id!: String
  RecipeDetails: RecipeModel = {}
  cuisineArray: any = []
  mealTypeArray: any = []
  ingredientsArray: any = []
  instructionsArray: any = []
  selectedMealType: any = []

  constructor(private api: ApiService, private router: Router) {
  }

  ngOnInit() {
    this.getAllRecipe()
  }


  getAllRecipe() {
    this.api.getAllRecipeAPI().subscribe((res: any) => {

      if (this.id) {
        this.RecipeDetails = res.find((item: any) => item._id == this.id)
        this.ingredientsArray = this.RecipeDetails.ingredients
        this.instructionsArray = this.RecipeDetails.instructions
        this.selectedMealType = this.RecipeDetails.mealType
      }




      res.forEach((item: any) => {
        !this.cuisineArray.includes(item.cuisine) && this.cuisineArray.push(item.cuisine)
        console.log(this.cuisineArray);

      })
      res.forEach((item: any) => {
        item.mealType.forEach((meal: string) => {
          !this.mealTypeArray.includes(meal) && this.mealTypeArray.push(meal)
          console.log(this.mealTypeArray);

        })


      })

    })
  }

  addRecipe() {
    // console.log(this.RecipeDetails);
    this.RecipeDetails.ingredients = this.ingredientsArray
    this.RecipeDetails.instructions = this.instructionsArray
    this.RecipeDetails.mealType = this.selectedMealType

    const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = this.RecipeDetails

    if (name && ingredients!.length > 0 && instructions!.length > 0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length > 0) {
      this.api.addRecipeAPI(this.RecipeDetails).subscribe({
        next: (res: any) => {
          console.log(res);


          alert("Recipe Added Successfully")
          this.RecipeDetails = {}
          this.ingredientsArray = []
          this.instructionsArray = []
          this.selectedMealType = []
          this.router.navigateByUrl('/admin/recipe-list')


        },
        error: (reason: any) => {
          alert(reason.error)
          this.RecipeDetails.name = ""

        }
      }
      )

    }
    else {
      alert("Please Fill The Form!!")
    }

  }

  addIngredients(ingredientsInput: any) {
    if (ingredientsInput.value) {
      this.ingredientsArray.push(ingredientsInput.value)
      ingredientsInput.value = ""
      console.log(this.ingredientsArray);

    }

  }

  removeIngredient(value: any) {
    this.ingredientsArray = this.ingredientsArray.filter((item: any) => item != value)
  }

  addInstructions(instructionInput: any) {
    if (instructionInput.value) {
      this.instructionsArray.push(instructionInput.value)
      instructionInput.value = ""
      console.log(this.instructionsArray);

    }

  }

  removeInstructions(value: any) {
    this.instructionsArray = this.instructionsArray.filter((item: any) => item != value)
  }

  addMealType(e: any) {
    if (e.target.checked) {
      !this.selectedMealType.includes(e.target.name) && this.selectedMealType.push(e.target.name)
      console.log(this.selectedMealType);


    }
    else {
      this.selectedMealType = this.selectedMealType.filter((item: any) => item != e.target.name)
      console.log(this.selectedMealType);


    }
  }

  removeMealType(meal: string) {
    this.selectedMealType = this.selectedMealType.filter((item: any) => item != meal)

  }

  editRecipe() {

    // console.log(this.RecipeDetails);
    this.RecipeDetails.ingredients = this.ingredientsArray
    this.RecipeDetails.instructions = this.instructionsArray
    this.RecipeDetails.mealType = this.selectedMealType

    const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = this.RecipeDetails

    if (name && ingredients!.length > 0 && instructions!.length > 0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length > 0) {
      // API Call
      this.api.editRecipeAPI(this.RecipeDetails, this.id).subscribe({
        next: (res: any) => {
          alert("Updated Successfully")
          this.RecipeDetails = {}
          this.ingredientsArray = []
          this.instructionsArray = []
          this.selectedMealType = []
          this.router.navigateByUrl('/admin/recipe-list')



        },
        error: (reason) => {
          console.log(reason.error);

        }
      })


    }
    else {
      alert("Please Fill The Form!!")
    }

  }

}
