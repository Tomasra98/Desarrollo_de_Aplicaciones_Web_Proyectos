import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfterContent } from './after-content';

describe('AfterContent', () => {
  let component: AfterContent;
  let fixture: ComponentFixture<AfterContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfterContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
