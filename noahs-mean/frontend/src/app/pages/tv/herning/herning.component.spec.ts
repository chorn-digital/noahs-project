import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HerningComponent } from './herning.component';

describe('HerningComponent', () => {
  let component: HerningComponent;
  let fixture: ComponentFixture<HerningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HerningComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HerningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
