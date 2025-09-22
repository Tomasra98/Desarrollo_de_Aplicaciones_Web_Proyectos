import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfterView } from './after-view';

describe('AfterView', () => {
  let component: AfterView;
  let fixture: ComponentFixture<AfterView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfterView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
