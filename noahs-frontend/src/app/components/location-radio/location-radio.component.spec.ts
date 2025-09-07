import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationRadioComponent } from './location-radio.component';

describe('LocationRadioComponent', () => {
  let component: LocationRadioComponent;
  let fixture: ComponentFixture<LocationRadioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LocationRadioComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocationRadioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
