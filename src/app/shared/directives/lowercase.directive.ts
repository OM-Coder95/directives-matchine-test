import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowercase]'
})
export class LowercaseDirective {

  constructor(private ele: ElementRef, private renderer: Renderer2) { }

  @HostListener('keyup')
  onKeyup() {

    let value: string = (this.ele.nativeElement as HTMLInputElement).value;

    this.renderer.setProperty(this.ele.nativeElement, 'value', value.toLowerCase())
  }
}
