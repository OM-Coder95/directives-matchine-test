import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCssHighlighter]'
})
export class CssHighlighterDirective {

  constructor(private ele: ElementRef, private renderer: Renderer2) { }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.renderer.setStyle(this.ele.nativeElement, 'backgroundColor', 'red');
  }

  @HostListener('mouseleave')

  onMouseLeave() {
    this.renderer.setStyle(this.ele.nativeElement, 'backgroundColor', 'white');
  }
}
