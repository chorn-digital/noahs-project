import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BagsvaerdComponent } from './bagsvaerd.component';

describe('BagsvaerdComponent', () => {
  let component: BagsvaerdComponent;
  let fixture: ComponentFixture<BagsvaerdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BagsvaerdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BagsvaerdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
