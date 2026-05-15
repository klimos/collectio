import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditCollectionPage } from './edit-collection';

describe('EditCollection', () => {
  let component: EditCollectionPage;
  let fixture: ComponentFixture<EditCollectionPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCollectionPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EditCollectionPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
