import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgpassComponent } from './forgpass.component';

describe('ForgpassComponent', () => {
  let component: ForgpassComponent;
  let fixture: ComponentFixture<ForgpassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ForgpassComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForgpassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
