import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appPreventDobuleClick]'
})
export class PreventDobuleClickDirective {

  constructor(private ele: ElementRef, private renderer: Renderer2) { }


  @HostListener('click')
  onClick() {

    this.renderer.setProperty(this.ele.nativeElement, 'disabled', true)

    setTimeout(() => {
      this.renderer.setProperty(this.ele.nativeElement, 'disabled', false)
    }, 2000)
  }
}
