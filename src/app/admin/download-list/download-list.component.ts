import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-download-list',
  templateUrl: './download-list.component.html',
  styleUrl: './download-list.component.css'
})
export class DownloadListComponent {

  constructor(private api: ApiService) { }

  downloadHistory: any = []

  ngOnInit() {
    this.getDownloadHistory()
  }

  getDownloadHistory() {
    this.api.getDownloadHistoryAPI().subscribe((res) => {
      this.downloadHistory = res

    })
  }

}
