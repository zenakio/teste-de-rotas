import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Big } from './big';

describe('Big', () => {
  let component: Big;
  let fixture: ComponentFixture<Big>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Big],
    }).compileComponents();

    fixture = TestBed.createComponent(Big);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
