export class RecipeModel {
    name?: string
    ingredients?: Array<String>
    instructions?: Array<String>
    prepTimeMinutes?: Number
    cookTimeMinutes?: Number
    servings?: Number
    difficulty?: String
    cuisine?: String
    caloriesPerServing?: Number
    image?: String
    mealType?: Array<String>
}