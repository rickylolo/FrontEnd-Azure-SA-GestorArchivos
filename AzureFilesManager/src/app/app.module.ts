// app.module.ts
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Importa FormsModule

import {
  provideHttpClient,
  withInterceptorsFromDi,
  withXhr,
} from '@angular/common/http'; // Importar HttpClientModule
import { AppComponent } from './app.component';
import { CardfilesComponent } from './cardfiles/cardfiles.component';
import { CardviewComponent } from './cardview/cardview.component';

@NgModule({
  declarations: [AppComponent, CardfilesComponent, CardviewComponent],
  bootstrap: [AppComponent],
  imports: [BrowserModule, FormsModule],
  providers: [provideHttpClient(withXhr(), withInterceptorsFromDi())],
})
export class AppModule {}
