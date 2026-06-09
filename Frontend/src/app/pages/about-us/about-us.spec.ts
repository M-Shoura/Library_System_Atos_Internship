import { ComponentFixture, TestBed } from '@angular/core/testing';

// --- THIS IS THE FIX ---
// Change 'AboutUs' to 'AboutUsComponent' to match your class name
import { AboutUsComponent } from './about-us';
// --- END OF FIX ---

describe('AboutUsComponent', () => {
  let component: AboutUsComponent;
  let fixture: ComponentFixture<AboutUsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutUsComponent] // This is correct for standalone components
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutUsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});