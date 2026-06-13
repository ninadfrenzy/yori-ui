import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyCanvas } from './daily-canvas';

describe('DailyCanvas', () => {
  let component: DailyCanvas;
  let fixture: ComponentFixture<DailyCanvas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyCanvas],
    }).compileComponents();

    fixture = TestBed.createComponent(DailyCanvas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
