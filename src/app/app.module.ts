import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { CssHighlighterComponent } from './shared/components/css-highlighter/css-highlighter.component';
import { LowercaseComponent } from './shared/components/lowercase/lowercase.component';
import { CreditCardNumberComponent } from './shared/components/credit-card-number/credit-card-number.component';
import { DirectiveRoutesModule } from './shared/routes/directive-routes/directive-routes.module';
import { FormsModule } from '@angular/forms';
import { CssHighlighterDirective } from './shared/directives/css-highlighter.directive';
import { LowercaseDirective } from './shared/directives/lowercase.directive';
import { CreditCardNumberDirective } from './shared/directives/credit-card-number.directive';
import { PreventAlphabetDirective } from './shared/directives/prevent-alphabet.directive';
import { PreventDobuleClickDirective } from './shared/directives/prevent-dobule-click.directive';
import { PreventAlphabetComponent } from './shared/components/prevent-alphabet/prevent-alphabet.component';
import { PreventDobuleClickComponent } from './shared/components/prevent-dobule-click/prevent-dobule-click.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    CssHighlighterComponent,
    LowercaseComponent,
    CreditCardNumberComponent,
    CssHighlighterDirective,
    LowercaseDirective,
    CreditCardNumberDirective,
    PreventAlphabetDirective,
    PreventDobuleClickDirective,
    PreventAlphabetComponent,
    PreventDobuleClickComponent
  ],
  imports: [
    BrowserModule,
    DirectiveRoutesModule,
    FormsModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
