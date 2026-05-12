import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewItemPage } from './new-item';

describe('NewItem', () => {
  let component: NewItemPage;
  let fixture: ComponentFixture<NewItemPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewItemPage],
    }).compileComponents();

    fixture = TestBed.createComponent(NewItemPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
