//HTTP PART
import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Recipe } from "../recipes/recipes.model";
import { RecipeService } from "../recipes/recipe.service";
import { map } from "rxjs-compat/operator/map";

@Injectable()
export class DataStorageService{

    constructor(private http: HttpClient,private recipesService:RecipeService){}

    storeRecipes(){
        const recipes = this.recipesService.getRecipes();
        this.http.put('https://recipe-project-ebfd1-default-rtdb.firebaseio.com/recipes.json',recipes)
        .subscribe(response =>{
            console.log(response);
        })
    }

    fetchRecipes(){
        this.http.get<Recipe[]>('https://recipe-project-ebfd1-default-rtdb.firebaseio.com/')
        // .pipe(map(recipes =>{
        //     return recipes.map(recipes =>{
        //         return {...recipes,ingredients: recipes.ingredients? recipes.ingredients:[]}
        //     });
        // }),tap(recipes => { this.recipeService.setRecipes(recipes); })
        // )
        // .subscribe(recipes => {
        //     console.log(recipes);
        //     this.recipesService.setRecipes(recipes);
        // })
        // ERRORS IN MAP 
    }
}