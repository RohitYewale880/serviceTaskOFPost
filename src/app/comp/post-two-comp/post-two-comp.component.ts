import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/modals/post';
import { ServicemoduleService } from 'src/app/service/service';

@Component({
  selector: 'app-post-two-comp',
  templateUrl: './post-two-comp.component.html',
  styleUrls: ['./post-two-comp.component.scss']
})
export class PostTwoCompComponent implements OnInit {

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
