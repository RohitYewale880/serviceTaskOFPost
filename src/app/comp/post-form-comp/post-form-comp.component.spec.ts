import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostFormCompComponent } from './post-form-comp.component';

describe('PostFormCompComponent', () => {
  let component: PostFormCompComponent;
  let fixture: ComponentFixture<PostFormCompComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostFormCompComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostFormCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
