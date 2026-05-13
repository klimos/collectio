import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditItemPage } from './edit-item';

describe('EditItem', () => {
  let component: EditItemPage;
  let fixture: ComponentFixture<EditItemPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditItemPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EditItemPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
