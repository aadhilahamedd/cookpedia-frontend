import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'


@Component({
  selector: 'app-view-recipe',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, RouterLink],
  templateUrl: './view-recipe.component.html',
  styleUrl: './view-recipe.component.css'
})
export class ViewRecipeComponent {

  recipeId: string = ""
  recipeDetails: any = {}
  relatedRecipe: any = {}

  constructor(private ar: ActivatedRoute, private api: ApiService) { }

  ngOnInit() {
    this.ar.params.subscribe((res: any) => {
      console.log(res);
      this.recipeId = res.id
      this.getRecipeDetails()

    })
  }
  getRecipeDetails() {
    this.api.getSingleRecipeAPI(this.recipeId).subscribe((res: any) => {
      this.recipeDetails = res
      console.log(this.recipeDetails);

      this.getRelatedRecipe(res.cuisine)


    })
  }
  getRelatedRecipe(cuisine: string) {
    this.api.getRelatedRecipeAPI(cuisine).subscribe((res: any) => {
      if (res.length > 1) {
        this.relatedRecipe = res.filter((item: any) => item._id != this.recipeId)
        console.log(this.relatedRecipe);
      }


    })
  }

  saveRecipe(){
    this.api.saveRecipeAPI(this.recipeId,this.recipeDetails).subscribe({
      next:(res:any)=>{
        alert("Recipe Added to your Collection")
      },
      error:(rsn:any)=>{
        alert(rsn.error)
      }
    })
  }

  generatePDF(){

    const pdf=new jsPDF()

    pdf.setFontSize(16)
    pdf.setTextColor("red")
    pdf.text(this.recipeDetails.name,10,10)
    pdf.setFontSize(12)
    pdf.setTextColor("black")
    pdf.text(`Cuisine:${this.recipeDetails.cuisine}`,10,20)
    pdf.text(`Servings:${this.recipeDetails.servings}`,10,25)
    pdf.text(`Mode of cooking:${this.recipeDetails.difficulty}`,10,30)
    pdf.text(`Total Preperation time:${this.recipeDetails.prepTimeMintes}`,10,35)
    pdf.text(`Total Cookinf time:${this.recipeDetails.cookingTimeMinute}`,10,40)
    pdf.text(`Total calories per Serving:${this.recipeDetails.caloriesPerServings}`,10,40)

    let head=[['Ingredients Needed','Cooking Instructions']]
    let body=[]
    body.push([this.recipeDetails.Ingredients,this.recipeDetails.Instruction])
    autoTable(pdf,{head,body,startY: 50})
    pdf.output('dataurlnewwindow')
    pdf.save('download-recipe.pdf')
  }

  downloadRecipe(){
    this.api.downloadRecipeAPI(this.recipeId,this.recipeDetails).subscribe((res:any)=>{
      this.generatePDF()   
    })
  }

}
