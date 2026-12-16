import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, Routes } from '@angular/router';
import { CssHighlighterComponent } from '../../components/css-highlighter/css-highlighter.component';
import { LowercaseComponent } from '../../components/lowercase/lowercase.component';
import { CreditCardNumberComponent } from '../../components/credit-card-number/credit-card-number.component';
import { PreventAlphabetComponent } from '../../components/prevent-alphabet/prevent-alphabet.component';
import { PreventDobuleClickComponent } from '../../components/prevent-dobule-click/prevent-dobule-click.component';

const routes: Routes = [
  {
    path: 'csshighlighter',
    component: CssHighlighterComponent
  },
  {
    path: 'lowercase',
    component: LowercaseComponent
  },
  {
    path: 'creditcardnumber',
    component: CreditCardNumberComponent
  },
  {
    path: 'preventalphabet',
    component: PreventAlphabetComponent
  },
  {
    path: 'preventdoubleclick',
    component: PreventDobuleClickComponent
  }
]

@NgModule({

  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class DirectiveRoutesModule { }
