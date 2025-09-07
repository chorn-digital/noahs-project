import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClosedVerticalComponent } from './closed-vertical.component';

describe('ClosedVerticalComponent', () => {
  let component: ClosedVerticalComponent;
  let fixture: ComponentFixture<ClosedVerticalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClosedVerticalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClosedVerticalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
