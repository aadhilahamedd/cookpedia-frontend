import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RecipeListComponent } from './recipe-list/recipe-list.component';
import { UsersListComponent } from './users-list/users-list.component';
import { RequestListComponent } from './request-list/request-list.component';
import { ManageRecipeComponent } from './manage-recipe/manage-recipe.component';
import { DownloadListComponent } from './download-list/download-list.component';

const routes: Routes = [
  { path: "", component: DashboardComponent },
  { path: "recipe-list", component: RecipeListComponent },
  { path: "users-list", component: UsersListComponent },
  { path: "request-list", component: RequestListComponent },
  { path: "add-recipe", component: ManageRecipeComponent },
  { path: "edit-recipe/:id", component: ManageRecipeComponent },
  { path: 'download-list', component: DownloadListComponent },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
