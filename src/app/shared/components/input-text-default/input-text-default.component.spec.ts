import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputTextDefaultComponent } from './input-text-default.component';

describe('InputTextDefaultComponent', () => {
  let component: InputTextDefaultComponent;
  let fixture: ComponentFixture<InputTextDefaultComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InputTextDefaultComponent]
    });
    fixture = TestBed.createComponent(InputTextDefaultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
