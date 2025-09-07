import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BagsvaerdClosedComponent } from './bagsvaerd-closed.component';

describe('BagsvaerdClosedComponent', () => {
  let component: BagsvaerdClosedComponent;
  let fixture: ComponentFixture<BagsvaerdClosedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BagsvaerdClosedComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BagsvaerdClosedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
