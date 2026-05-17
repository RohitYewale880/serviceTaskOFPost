import { Injectable } from '@angular/core';
import { Ipost } from '../modals/post';

@Injectable({
  providedIn: 'root'
})
export class ServicemoduleService {

  constructor() { }

  editobj !:Ipost

  posts: Array<Ipost> = [
    {
      id: 1,
      title: 'Angular Basics',
      content: 'Introduction to Angular framework and components.'
    },
    {
      id: 2,
      title: 'TypeScript',
      content: 'Learn variables, functions, interfaces and classes.'
    },
    {
      id: 3,
      title: 'Node JS',
      content: 'Backend development using Node and Express.'
    },
    {
      id: 4,
      title: 'MongoDB',
      content: 'NoSQL database using collections and documents.'
    }
  ];

  onremove(id: number) {
    let getindex = this.posts.findIndex((ele) => ele.id === id)
    this.posts.splice(getindex, 1)
  }

  onAddpost(post:Ipost){
    this.posts.unshift(post)
  }

  geteditobj(obj:Ipost){
    this.editobj = obj
  }

  onUpdate(editobj:Ipost){
    
  }
}
