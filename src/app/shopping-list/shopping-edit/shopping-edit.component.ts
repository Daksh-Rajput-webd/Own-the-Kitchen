import { NgForOf } from '@angular/common';
import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subscription } from 'rxjs';

import { Ingredient } from '../../shared/ingredient.model';
import { ShoppingListService } from '../shopping-list.service';

@Component({
  selector: 'app-shopping-edit',
  templateUrl: './shopping-edit.component.html',
  styleUrls: ['./shopping-edit.component.css']
})
export class ShoppingEditComponent implements OnInit {
  @ViewChild('f') slForm!: NgForm;
  // @ViewChild('nameInput', { static: false })
  // nameInputRef!: ElementRef;
  // @ViewChild('amountInput', { static: false })
  // amountInputRef!: ElementRef;

  subscriptionse = new Subscription;
  editMode: boolean = false;
  editeditemIndex!: number;
  editedItem?: Ingredient;

  constructor(private slService: ShoppingListService) { }

  ngOnInit() {
    this.slService.startedEditing.subscribe(
      (indexes: number) => {
        this.editeditemIndex = indexes;
        this.editMode = true;
        this.editedItem = this.slService.showIngredient(indexes);
        this.slForm.setValue({
          name: this.editedItem.name,
          amount: this.editedItem.amount
        })
      }
    );
  }
  ngOnDestroy() {
    this.subscriptionse.unsubscribe();
  }

  onSubmit(form: NgForm) {
    // const ingName = this.nameInputRef.nativeElement.value;
    // const ingAmount = this.amountInputRef.nativeElement.value;

    const values = form.value;

    const newIngredient = new Ingredient(values.name, values.amount);
    if (this.editMode) {
      this.slService.updateIngredient(this.editeditemIndex, newIngredient);
    } else {
      this.slService.addIngredient(newIngredient);
    }
    this.editMode = false;
    form.reset();
  }

  onClear(){
    this.slForm.reset();
    this.editMode = false;
  }
  onDelete(){
    this.slService.deleteIngredient(this.editeditemIndex);   
    this.onClear();
  }

}
