import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoworkingClosedComponent } from './coworking-closed.component';

describe('CoworkingClosedComponent', () => {
  let component: CoworkingClosedComponent;
  let fixture: ComponentFixture<CoworkingClosedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CoworkingClosedComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoworkingClosedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
