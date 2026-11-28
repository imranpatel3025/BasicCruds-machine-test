import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoCrudComponent } from './components/todo-crud/todo-crud.component';
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BlogCrudComponent } from './components/blog-crud/blog-crud.component'
import { OverlayModule } from '@angular/cdk/overlay';
import { StudentCrudComponent } from './components/student-crud/student-crud.component';
import { MovieCrudComponent } from './components/movie-crud/movie-crud.component';
import { ProductCrudComponent } from './components/product-crud/product-crud.component';

@NgModule({
  declarations: [
    AppComponent,
    TodoCrudComponent,
    BlogCrudComponent,
    StudentCrudComponent,
    MovieCrudComponent,
    ProductCrudComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatButtonModule,
    MatSnackBarModule,
    OverlayModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
