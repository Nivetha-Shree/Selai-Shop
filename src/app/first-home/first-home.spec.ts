import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FirstHome } from './first-home';

describe('FirstHome', () => {
  let component: FirstHome;
  let fixture: ComponentFixture<FirstHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FirstHome],
    }).compileComponents();

    fixture = TestBed.createComponent(FirstHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
