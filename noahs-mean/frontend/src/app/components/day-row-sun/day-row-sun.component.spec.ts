import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayRowSunComponent } from './day-row-sun.component';

describe('DayRowSunComponent', () => {
  let component: DayRowSunComponent;
  let fixture: ComponentFixture<DayRowSunComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DayRowSunComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayRowSunComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
