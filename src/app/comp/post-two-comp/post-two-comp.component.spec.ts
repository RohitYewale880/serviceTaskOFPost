import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostTwoCompComponent } from './post-two-comp.component';

describe('PostTwoCompComponent', () => {
  let component: PostTwoCompComponent;
  let fixture: ComponentFixture<PostTwoCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostTwoCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostTwoCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
