import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayRowThuComponent } from './day-row-thu.component';

describe('DayRowThuComponent', () => {
  let component: DayRowThuComponent;
  let fixture: ComponentFixture<DayRowThuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DayRowThuComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayRowThuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
