import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyanmicCssClass } from './dyanmic-css-class';

describe('DyanmicCssClass', () => {
  let component: DyanmicCssClass;
  let fixture: ComponentFixture<DyanmicCssClass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DyanmicCssClass],
    }).compileComponents();

    fixture = TestBed.createComponent(DyanmicCssClass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
