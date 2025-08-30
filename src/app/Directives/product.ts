import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appProduct]',
})
export class ProductDirective {
  constructor(private el: ElementRef) {
    this.el.nativeElement.style.borderRadius = '50px';
    this.el.nativeElement.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
  }
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.4)';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
  }
}
