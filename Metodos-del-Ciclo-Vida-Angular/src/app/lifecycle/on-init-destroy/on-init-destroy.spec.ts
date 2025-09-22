import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnInitDestroy } from './on-init-destroy';

describe('OnInitDestroy', () => {
  let component: OnInitDestroy;
  let fixture: ComponentFixture<OnInitDestroy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnInitDestroy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnInitDestroy);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
