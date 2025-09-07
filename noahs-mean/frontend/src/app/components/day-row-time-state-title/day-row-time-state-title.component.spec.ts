import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayRowTimeStateTitleComponent } from './day-row-time-state-title.component';

describe('DayRowTimeStateTitleComponent', () => {
  let component: DayRowTimeStateTitleComponent;
  let fixture: ComponentFixture<DayRowTimeStateTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DayRowTimeStateTitleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayRowTimeStateTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
