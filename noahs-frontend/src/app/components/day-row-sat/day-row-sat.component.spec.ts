import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayRowSatComponent } from './day-row-sat.component';

describe('DayRowSatComponent', () => {
  let component: DayRowSatComponent;
  let fixture: ComponentFixture<DayRowSatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DayRowSatComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayRowSatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
