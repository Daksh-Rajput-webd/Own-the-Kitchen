import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RecipeService } from '../../recipe.service';
import { Recipe } from '../../recipes.model';

@Component({
  selector: 'app-recipeitem',
  templateUrl: './recipeitem.component.html',
  styleUrls: ['./recipeitem.component.css']
})
export class RecipeitemComponent implements OnInit {
  @Input() recipe: any = Recipe;
  @Input() index!:number;

//@Output() recipeSelected = new EventEmitter<void>();
  
 // constructor(private recipeService:RecipeService) { }

  ngOnInit(): void {
  }

//   onSelected() {
//  //   this.recipeSelected.emit();
//  this.recipeService.recipeSelected.emit(this.recipe)
//   }
}
