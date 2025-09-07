import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayRowWedComponent } from './day-row-wed.component';

describe('DayRowWedComponent', () => {
  let component: DayRowWedComponent;
  let fixture: ComponentFixture<DayRowWedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DayRowWedComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayRowWedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
