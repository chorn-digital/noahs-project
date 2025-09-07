import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstimateTimeComponent } from './estimate-time.component';

describe('EstimateTimeComponent', () => {
  let component: EstimateTimeComponent;
  let fixture: ComponentFixture<EstimateTimeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EstimateTimeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstimateTimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
