import {AfterViewInit, Component, ElementRef, Inject} from '@angular/core';
import {DOCUMENT} from "@angular/common";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
// export class AppComponent {
//
// }

export class AppComponent implements AfterViewInit {
  constructor(
    private elementRef: ElementRef,
    @Inject(DOCUMENT) private document: Document) {
  }

  // ngAfterViewInit() {
  //   this.elementRef.nativeElement.ownerDocument
  //     .body.style.backgroundImage = 'linear-gradient(to right, #c7e1de, #005f75)';
  // }

  ngAfterViewInit(): void {
    this.toggleBackground()
  }

  toggleBackground() {
    // @ts-ignore
    this.document.querySelector('body').classList.toggle('bg')
  }
}
