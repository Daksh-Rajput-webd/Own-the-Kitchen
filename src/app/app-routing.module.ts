import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RecipeEditComponent } from "./recipes/recipe-edit/recipe-edit.component";
import { RecipedetailComponent } from "./recipes/recipedetail/recipedetail.component";
import { RecipesComponent } from "./recipes/recipes.component";
//import { RecipesResolverService } from "./recipes/recipesresolver.service";
import { RecipestartComponent } from "./recipes/recipestart/recipestart.component";
import { ShoppingListComponent } from "./shopping-list/shopping-list.component";

const appRoutes: Routes = [
    { path: '', redirectTo: '/recipes' , pathMatch:'full'},
    { path: 'recipes', component: RecipesComponent , children:[
        {path:'',component: RecipestartComponent},
        {path:'new',component:RecipeEditComponent},
        {path:':id',component:RecipedetailComponent}, //add resolve: [RecipesResolverService]
        {path:':id/edit',component:RecipeEditComponent}, //add resolve: [RecipesResolverService]
    ]},
    { path: 'shopping-list', component: ShoppingListComponent }
]
@NgModule({
    imports:[RouterModule.forRoot(appRoutes)],
    exports:[RouterModule]
})
export class AppRoutingModule {

}