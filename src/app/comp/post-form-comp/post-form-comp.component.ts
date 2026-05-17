import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Ipost } from 'src/app/modals/post';
import { ServicemoduleService } from 'src/app/service/service';

@Component({
  selector: 'app-post-form-comp',
  templateUrl: './post-form-comp.component.html',
  styleUrls: ['./post-form-comp.component.scss']
})
export class PostFormCompComponent implements OnInit {

  isineditmode: boolean = false
  constructor(
    private _service :ServicemoduleService
  ) { }

  @ViewChild('title') title!: ElementRef
  @ViewChild('content') content!: ElementRef

  ngOnInit(): void {
  }

  onAddPost() {
    let newobj: Ipost = {
      title : this.title.nativeElement.value,
      content:this.content.nativeElement.value,
      id:Date.now()
    }

    this._service.onAddpost(newobj)

    this.title.nativeElement.value = ''
    this.content.nativeElement.value = ''
  }



  
}
