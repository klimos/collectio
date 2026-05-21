import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditCollectioPage } from './edit-collectio';

describe('EditCollectio', () => {
  let component: EditCollectioPage;
  let fixture: ComponentFixture<EditCollectioPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCollectioPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EditCollectioPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
