import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightLayout } from './flight-layout';

describe('FlightLayout', () => {
  let component: FlightLayout;
  let fixture: ComponentFixture<FlightLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
