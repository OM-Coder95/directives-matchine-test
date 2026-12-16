import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appPreventAlphabet]'
})
export class PreventAlphabetDirective {

  constructor(private ele: ElementRef, private renderer: Renderer2) { }

  @HostListener('input')
  onInput() {
    let inputElement = this.ele.nativeElement as HTMLInputElement;

    let val: string = inputElement.value.replace(/\s+/g, '');

    if (/[^\d]/.test(val)) {
      inputElement.nextElementSibling?.classList.remove('d-none')
    } else {
      inputElement.nextElementSibling?.classList.add('d-none')
    }

    inputElement.value = val;
  }
}
