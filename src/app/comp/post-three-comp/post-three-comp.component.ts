import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/modals/post';
import { ServicemoduleService } from 'src/app/service/service';

@Component({
  selector: 'app-post-three-comp',
  templateUrl: './post-three-comp.component.html',
  styleUrls: ['./post-three-comp.component.scss']
})
export class PostThreeCompComponent implements OnInit {

  postArray!: Array<Ipost>
   constructor(
     private _service: ServicemoduleService
   ) { }
 
   ngOnInit(): void {
     this.postArray = this._service.posts
   }
 
   trackByfun(index: number, item: Ipost) {
     return item.id
   }

   onRemove(id : number){
    this._service.onremove(id)
  }

}
