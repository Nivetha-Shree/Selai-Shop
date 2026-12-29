import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FifthHome } from './fifth-home';

describe('FifthHome', () => {
  let component: FifthHome;
  let fixture: ComponentFixture<FifthHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FifthHome],
    }).compileComponents();

    fixture = TestBed.createComponent(FifthHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
