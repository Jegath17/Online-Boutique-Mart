import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WelcomeloginComponent } from './welcomelogin.component';

describe('WelcomeloginComponent', () => {
  let component: WelcomeloginComponent;
  let fixture: ComponentFixture<WelcomeloginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WelcomeloginComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WelcomeloginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
