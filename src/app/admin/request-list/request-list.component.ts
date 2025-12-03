import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-request-list',
  templateUrl: './request-list.component.html',
  styleUrl: './request-list.component.css'
})
export class RequestListComponent {

    feedback: any = []

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.getFeedback()
  }


  getFeedback() {
    this.api.getFeedbackHistoryAPI().subscribe((res) => {
      this.feedback = res

    })
  }

  updateFeedbackStatus(id: string, status: string) {
    this.api.updateFeedbackStatusAPI(id, status).subscribe((res:any)=>{
     this.getFeedback()
      
    })
  }

}
