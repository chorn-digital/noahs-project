import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayRowFriComponent } from './day-row-fri.component';

describe('DayRowFriComponent', () => {
  let component: DayRowFriComponent;
  let fixture: ComponentFixture<DayRowFriComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DayRowFriComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayRowFriComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
