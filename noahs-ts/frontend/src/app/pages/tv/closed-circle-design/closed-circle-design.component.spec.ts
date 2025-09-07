import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClosedCircleDesignComponent } from './closed-circle-design.component';

describe('AfterClosed15Component', () => {
  let component: ClosedCircleDesignComponent;
  let fixture: ComponentFixture<ClosedCircleDesignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClosedCircleDesignComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClosedCircleDesignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
