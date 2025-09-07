import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpeningVerticalComponent } from './opening-vertical.component';

describe('OpeningVerticalComponent', () => {
  let component: OpeningVerticalComponent;
  let fixture: ComponentFixture<OpeningVerticalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OpeningVerticalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpeningVerticalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
