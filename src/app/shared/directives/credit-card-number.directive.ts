import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCreditCardNumber]'
})
export class CreditCardNumberDirective {

  constructor(private ele: ElementRef, private renderer: Renderer2) { }

  @HostListener('input')
  isNumberValid() {

    let inputElement = this.ele.nativeElement as HTMLInputElement;

    let val = inputElement.value.replace(/\s+/g, '');

    if (val.length > 16) {
      val = val.substring(0, 16);
    }

    if (/[^\d]/.test(val)) {
      inputElement.nextElementSibling?.classList.remove('d-none')
    } else {
      inputElement.nextElementSibling?.classList.add('d-none')
    }

    val = this.formatNumber(val);
    inputElement.value = val;
  }

  formatNumber(data: string) {
    let arr: Array<string> = [];
    for (let i = 0; i < data.length; i += 4) {
      arr.push(data.substring(i, i + 4));
    }

    return arr.join(' ');
  }
}
