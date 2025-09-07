import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayRowMondayComponent } from './day-row-monday.component';

describe('DayRowMondayComponent', () => {
  let component: DayRowMondayComponent;
  let fixture: ComponentFixture<DayRowMondayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DayRowMondayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayRowMondayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
