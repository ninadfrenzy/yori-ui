import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduleTasks } from './schedule-tasks';

describe('ScheduleTasks', () => {
  let component: ScheduleTasks;
  let fixture: ComponentFixture<ScheduleTasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScheduleTasks],
    }).compileComponents();

    fixture = TestBed.createComponent(ScheduleTasks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
