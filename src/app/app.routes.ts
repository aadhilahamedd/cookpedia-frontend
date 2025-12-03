import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { PnfComponent } from './pnf/pnf.component';
import { RecipesComponent } from './recipes/recipes.component';
import { ViewRecipeComponent } from './view-recipe/view-recipe.component';
import { ProfileComponent } from './profile/profile.component';
import { SavedRecipeComponent } from './saved-recipe/saved-recipe.component';
import { adminGuardGuard } from './guards/admin-guard.guard';
import { userGuardGuard } from './guards/user-guard.guard';



export const routes: Routes = [

    { path: "admin",canActivate:[adminGuardGuard], loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule) },


    { path: "", component: HomeComponent, title: "Home" },
    { path: "about", component: AboutComponent, title: "About" },
    { path: "contact", component: ContactComponent, title: "Contact" },
    { path: "recipes", component: RecipesComponent, title: "Recipes" },
    { path: "login", component: LoginComponent, title: "Login" },
    { path: "register", component: RegisterComponent, title: "Register" },
    { path: "recipe/:id/view",canActivate:[userGuardGuard], component: ViewRecipeComponent, title: "viewRecipe" },
    { path: "profile",canActivate:[userGuardGuard], component: ProfileComponent, title: "profile" },
    { path: "saved-recipe",canActivate:[userGuardGuard], component: SavedRecipeComponent, title: "Saved Recipes" },
    

    { path: "**", component: PnfComponent, title: "Page Not Found" },








];
