import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostOneCompComponent } from './post-one-comp.component';

describe('PostOneCompComponent', () => {
  let component: PostOneCompComponent;
  let fixture: ComponentFixture<PostOneCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostOneCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostOneCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
