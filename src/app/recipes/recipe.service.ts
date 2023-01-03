import { EventEmitter, Injectable } from "@angular/core";
import { Subject } from "rxjs";
import { Ingredient } from "src/app/shared/ingredient.model";
import { ShoppingListService } from "../shopping-list/shopping-list.service";
import { Recipe } from "./recipes.model";

@Injectable()
export class RecipeService {
 recipeSelected = new Subject<Recipe>();//earlier eventemmitter

private recipes: Recipe[] = [
    new Recipe('Burger', 'Veg-Burger', 
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM99hmKhyLF1c1Itwn34eDktIHLWbVjRcHWw&usqp=CAU',[
        new Ingredient('Buns',2),
        new Ingredient('Potato',2),
        new Ingredient('Vegs',2)
    ]),
    new Recipe('Sweets', 'Barfi garnished with almonds and pistachio', 
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfyUtVmg9RL86xSWc4AQ_L8jKp8mKUAji2ug&usqp=CAU',[
        new Ingredient('Milk(in litres)',3),
        new Ingredient('Sugar cubes',5),
        new Ingredient('Almonds',10),
        new Ingredient('Pistachio',10)
    ])];
    recipesChanged = new Subject<Recipe[]>();

    constructor(private slService: ShoppingListService){

    }

    getRecipes(){
        return this.recipes.slice();
    }

    getRecipe(index:number){
        return this.recipes[index];
    }
    AddtoShoppingList(ingredients: Ingredient[]){
        this.slService.addIngredients(ingredients);
    }

    addRecipe(recipe: Recipe) {
        this.recipes.push(recipe);
        this.recipesChanged.next(this.recipes.slice());
      }
    
      updateRecipe(index: number, newRecipe: Recipe) {
        this.recipes[index] = newRecipe;
        this.recipesChanged.next(this.recipes.slice());
      }
    
      deleteRecipe(index: number) {
        this.recipes.splice(index, 1);
        this.recipesChanged.next(this.recipes.slice());
      }

      setRecipes(recipes:Recipe[]){
        this.recipes=recipes;
        this.recipesChanged.next(this.recipes.slice())
      }
}