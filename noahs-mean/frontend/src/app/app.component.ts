import {AfterViewInit, Component, ElementRef, Inject, OnInit} from '@angular/core';
import {DOCUMENT} from "@angular/common";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent implements AfterViewInit, OnInit {
  constructor(
    private router: Router,
    private activeRouter: ActivatedRoute,
    private elementRef: ElementRef,
    @Inject(DOCUMENT) private document: Document) {
  }

  ngOnInit(): void {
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
