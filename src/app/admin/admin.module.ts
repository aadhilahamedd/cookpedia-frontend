import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { DownloadListComponent } from './download-list/download-list.component';
import { UsersListComponent } from './users-list/users-list.component';
import { RecipeListComponent } from './recipe-list/recipe-list.component';
import { RequestListComponent } from './request-list/request-list.component';
import { ManageRecipeComponent } from './manage-recipe/manage-recipe.component';
import { FormsModule } from "@angular/forms";
import { SearchPipe } from '../pipes/search.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatCalendar, MatDatepickerModule } from '@angular/material/datepicker';
import { HighchartsChartModule } from 'highcharts-angular';
import { MatNativeDateModule } from '@angular/material/core';







@NgModule({
  declarations: [
    DashboardComponent,
    SidebarComponent,
    DownloadListComponent,
    UsersListComponent,
    RecipeListComponent,
    RequestListComponent,
    ManageRecipeComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule,
    SearchPipe,
    MatCardModule,
    MatCalendar,
    HighchartsChartModule,
    MatDatepickerModule,
    MatNativeDateModule
  ]
})
export class AdminModule { }
