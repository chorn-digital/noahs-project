import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayRowTueComponent } from './day-row-tue.component';

describe('DayRowTueComponent', () => {
  let component: DayRowTueComponent;
  let fixture: ComponentFixture<DayRowTueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DayRowTueComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayRowTueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
