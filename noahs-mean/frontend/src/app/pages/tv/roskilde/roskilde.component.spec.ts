import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoskildeComponent } from './roskilde.component';

describe('RoskildeComponent', () => {
  let component: RoskildeComponent;
  let fixture: ComponentFixture<RoskildeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoskildeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoskildeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
