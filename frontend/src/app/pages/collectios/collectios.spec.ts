import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CollectiosPage } from './collectios';

describe('Collectios', () => {
  let component: CollectiosPage;
  let fixture: ComponentFixture<CollectiosPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollectiosPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CollectiosPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
