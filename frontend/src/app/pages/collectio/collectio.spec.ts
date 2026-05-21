import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CollectioPage } from './collectio';

describe('Collectio', () => {
  let component: CollectioPage;
  let fixture: ComponentFixture<CollectioPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollectioPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CollectioPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
