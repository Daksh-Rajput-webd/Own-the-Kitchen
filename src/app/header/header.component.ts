import { Component, OnInit, Output ,EventEmitter} from '@angular/core';
import { DataStorageService } from '../shared/data-storage.service';
//import { EventEmitter } from 'stream';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
//  @Output() featureSelected = new EventEmitter<string>();
  
  // onSelect(feature:string){
  //   this.featureSelected.emit(feature);
  // }

  constructor(private dataStorageservice : DataStorageService) { }

  ngOnInit(): void {
  }
  onSaveData(){
    this.dataStorageservice.storeRecipes();
  }

  onFetchData(){
    this.dataStorageservice.fetchRecipes(); //later.subscribe();
  }
}
