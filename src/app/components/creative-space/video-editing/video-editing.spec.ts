import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VideoEditing } from './video-editing';

describe('VideoEditing', () => {
  let component: VideoEditing;
  let fixture: ComponentFixture<VideoEditing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoEditing],
    }).compileComponents();

    fixture = TestBed.createComponent(VideoEditing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
