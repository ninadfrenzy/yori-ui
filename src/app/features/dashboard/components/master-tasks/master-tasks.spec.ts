import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterTasks } from './master-tasks';

describe('MasterTasks', () => {
  let component: MasterTasks;
  let fixture: ComponentFixture<MasterTasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasterTasks],
    }).compileComponents();

    fixture = TestBed.createComponent(MasterTasks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
