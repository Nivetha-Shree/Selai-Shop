import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SecondHome } from './second-home';

describe('SecondHome', () => {
  let component: SecondHome;
  let fixture: ComponentFixture<SecondHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondHome],
    }).compileComponents();

    fixture = TestBed.createComponent(SecondHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
