import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HerningClosedComponent } from './herning-closed.component';

describe('HerningClosedComponent', () => {
  let component: HerningClosedComponent;
  let fixture: ComponentFixture<HerningClosedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HerningClosedComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HerningClosedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
