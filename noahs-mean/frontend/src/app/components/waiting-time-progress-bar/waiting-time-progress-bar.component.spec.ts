import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitingTimeProgressBarComponent } from './waiting-time-progress-bar.component';

describe('WaitingTimeProgressBarComponent', () => {
  let component: WaitingTimeProgressBarComponent;
  let fixture: ComponentFixture<WaitingTimeProgressBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WaitingTimeProgressBarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaitingTimeProgressBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
