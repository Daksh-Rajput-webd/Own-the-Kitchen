import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { RecipeService } from '../recipe.service';
import { Recipe } from '../recipes.model';

@Component({
  selector: 'app-recipelist',
  templateUrl: './recipelist.component.html',
  styleUrls: ['./recipelist.component.css']
})
export class RecipelistComponent implements OnInit {
 // @Output() recipewasSelected = new EventEmitter<Recipe>();
  
  recipes: Recipe[] = [];
  subscription!: Subscription;

  // recipes: Recipe[] = [new Recipe('A test recipe','Simple test','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStB2b-YH3ev3TzntBN-p2g7B1sUYbNaW2GEw&usqp=CAU'),
  // new Recipe('Another test recipe','Simple test','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStB2b-YH3ev3TzntBN-p2g7B1sUYbNaW2GEw&usqp=CAU')];
  
  constructor(private recipeService:RecipeService , private router:Router,
              private route:ActivatedRoute) { }


  ngOnInit(): void {
    this.subscription = this.recipeService.recipesChanged
      .subscribe(
        (recipes: Recipe[]) => {
          this.recipes = recipes;
        }
      );
    this.recipes=this.recipeService.getRecipes();
  }

  //Command
  onNewRecipe(){
    this.router.navigate(['new'],{relativeTo:this.route })
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  
//   onRecipeSelected(recipe:Recipe){
//     this.recipewasSelected.emit(recipe);
//   }
 }
