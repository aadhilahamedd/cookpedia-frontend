import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  serverUrl:String="https://cookpedia-iu6g.onrender.com"
  constructor(private http:HttpClient) { }

  getAllRecipeAPI(){
    return this.http.get(`${this.serverUrl}/all-recipes`)
  }


  addTestimonyAPI(reqBody:any){
    return this.http.post(`${this.serverUrl}/new-recipes`,reqBody)
  }

  registerAPI(reqBody:any){
    return this.http.post(`${this.serverUrl}/new-register`,reqBody)
  }


  loginAPI(reqBody:any){
    return this.http.post(`${this.serverUrl}/login`,reqBody)
  }
  appendToken(){
    let headers=new HttpHeaders()
    const token=sessionStorage.getItem("token")

    if(token){
      headers=headers.append("Authorization",`Bearer ${token}`)
    }
    return {headers}
  }

  getSingleRecipeAPI(recipeId:string){
    return this.http.get(`${this.serverUrl}/recipe/${recipeId}/view`,this.appendToken())
  }

  getRelatedRecipeAPI(cuisine:string) {
    return this.http.get(`${this.serverUrl}/related-recipe?cuisine=${cuisine}`,this.appendToken())
  }

  saveRecipeAPI(recipeId:string,reqBody:any){
    return this.http.post(`${this.serverUrl}/save-recipes/${recipeId}`,reqBody,this.appendToken())
  }

  getSavedRecipeAPI(){
    return this.http.get(`${this.serverUrl}/get-save-recipe`,this.appendToken())
  }
  
  downloadRecipeAPI(recipeId:string,reqBody:any){
    return this.http.post(`${this.serverUrl}/download-Recipe/${recipeId}`,reqBody,this.appendToken())
  }

  getDownloadedRecipeAPI(){
    return this.http.get(`${this.serverUrl}/get-downloaded-recipe`,this.appendToken())
  }

  updateUserProfileAPI(profileImage:any){
    return this.http.put(`${this.serverUrl}/update-profile`,profileImage,this.appendToken())
  }

   viewAllUsersAPI() {
    return this.http.get(`${this.serverUrl}/view-all-users`, this.appendToken())
  }

  getDownloadHistoryAPI() {
    return this.http.get(`${this.serverUrl}/view-downloads`, this.appendToken())
  }

  getFeedbackHistoryAPI() {
    return this.http.get(`${this.serverUrl}/view-testimonials`, this.appendToken())
  }

  updateFeedbackStatusAPI(id: string, status: string) {
    return this.http.put(`${this.serverUrl}/update-testimonial/${id}?status=${status}`, {}, this.appendToken())
  }

  getApprovedFeedbackAPI(){
    return this.http.get(`${this.serverUrl}/get-testimonial`)
  }

  addRecipeAPI(reqBody: any){
    return this.http.post(`${this.serverUrl}/add-recipe`,reqBody,this.appendToken())
  }

  editRecipeAPI(reqBody: any, id: String){
    return this.http.put(`${this.serverUrl}/edit-recipe/${id}`,reqBody,this.appendToken())
  }

  deleteRecipeApi(id:String){
    return this.http.delete(`${this.serverUrl}/delete-recipe/${id}`,this.appendToken())
  }

  getChartData() {
    this.getDownloadHistoryAPI().subscribe((res: any) => {
      let downloadCountChart: any = []
      let output: any = {}
      res.forEach((item: any) => {
        if (output.hasOwnProperty(item.recipe_cuisine)) {
          output[item.recipe_cuisine] += item.count
        }
        else {
          output[item.recipe_cuisine] = item.count
        }
      });
      console.log(output);

      for (let key in output) {

        downloadCountChart.push({ name: key, y: output[key] })
        // console.log(downloadCountChart);


      }
      localStorage.setItem("charts", JSON.stringify(downloadCountChart))


      console.log(downloadCountChart);
    })
  }

}
