import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThirdHome } from './third-home';

describe('ThirdHome', () => {
  let component: ThirdHome;
  let fixture: ComponentFixture<ThirdHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThirdHome],
    }).compileComponents();

    fixture = TestBed.createComponent(ThirdHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
