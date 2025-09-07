import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoskildeClosedComponent } from './roskilde-closed.component';

describe('RoskildeClosedComponent', () => {
  let component: RoskildeClosedComponent;
  let fixture: ComponentFixture<RoskildeClosedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoskildeClosedComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoskildeClosedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
