import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreativeSpace } from './creative-space';

describe('CreativeSpace', () => {
  let component: CreativeSpace;
  let fixture: ComponentFixture<CreativeSpace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreativeSpace],
    }).compileComponents();

    fixture = TestBed.createComponent(CreativeSpace);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
