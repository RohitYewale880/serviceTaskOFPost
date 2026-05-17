import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PostOneCompComponent } from './comp/post-one-comp/post-one-comp.component';
import { PostTwoCompComponent } from './comp/post-two-comp/post-two-comp.component';
import { PostThreeCompComponent } from './comp/post-three-comp/post-three-comp.component';
import { PostFormCompComponent } from './comp/post-form-comp/post-form-comp.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [
    AppComponent,
    PostOneCompComponent,
    PostTwoCompComponent,
    PostThreeCompComponent,
    PostFormCompComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
