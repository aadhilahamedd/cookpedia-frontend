import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import * as Highcharts from 'highcharts';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {

  isSidebarOpen:boolean=true
  userCount:number=0
  recipeCount:number=0
  downloadcount:number=0
  requestCount:number=0
  selected=new Date()
   Highcharts: typeof Highcharts = Highcharts;
   chartOptions:any={}

  constructor(private router:Router , private api: ApiService){ 

    if(localStorage.getItem("chart")){
      let chartData=JSON.parse(localStorage.getItem("chart")||'')
    }

    this.chartOptions={
      chart:{
        type:'bar'
      },
      title:{
        text:'Analysis pf Download Recipes Based on Cuisine',
        align:'left'
      },
      yAxis:{
        title:{
          text: 'Total Download Recipe Count',

        }
      },
      credits:{
        enabled:false
      },
      series:[
        {name:'CUisine',
          colorByPoint:true,
          type:'bar',
          date:[
            {name:'Italian',y:23},
            {name:'Asian',y:21},
            {name:'Turkish',y:5},

          ]
        }
      ]
    }
  }


  ngOnInit() {
    this.userCountAPI()
    this.recipeCountAPI()
    this.downloadCountAPI()
    this.pendingFeedbackAPI()
  }



  menuBtnClicked(){
    this.isSidebarOpen=!this.isSidebarOpen

  }
  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')
  }

    userCountAPI() {
    this.api.viewAllUsersAPI().subscribe((res: any) => {
      this.userCount = res.length
      console.log(this.userCount);
    })
  }

  recipeCountAPI() {
    this.api.getAllRecipeAPI().subscribe((res: any) => {
      this.recipeCount = res.length
    })
  }

  downloadCountAPI() {
    this.api.getDownloadHistoryAPI().subscribe((res: any) => {
      this.downloadcount = res.length

    })
  }

  pendingFeedbackAPI() {
    this.api.getFeedbackHistoryAPI().subscribe((res: any) => {
      console.log(res);

      const result = res.filter((pro: any) => pro.status == "Pending")
      this.requestCount = result.length
      console.log(this.requestCount);

    })
  }

}
