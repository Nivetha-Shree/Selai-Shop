import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ForthHome } from './forth-home';

describe('ForthHome', () => {
  let component: ForthHome;
  let fixture: ComponentFixture<ForthHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForthHome],
    }).compileComponents();

    fixture = TestBed.createComponent(ForthHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
