
import { Directive, ElementRef, Renderer2, Input, HostListener, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnInit {
  @Input() appHighlight: string | '' = '';
  constructor(private el: ElementRef, private renderer: Renderer2) {}
  ngOnInit(): void { if (this.appHighlight) this.setBg(this.appHighlight); }
  @HostListener('mouseenter') onEnter() { this.setBg(this.appHighlight || '#fef08a'); }
  @HostListener('mouseleave') onLeave() { this.setBg(''); }
  private setBg(color: string) {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 150ms ease');
  }
}
