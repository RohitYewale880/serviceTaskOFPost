import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostThreeCompComponent } from './post-three-comp.component';

describe('PostThreeCompComponent', () => {
  let component: PostThreeCompComponent;
  let fixture: ComponentFixture<PostThreeCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostThreeCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostThreeCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
