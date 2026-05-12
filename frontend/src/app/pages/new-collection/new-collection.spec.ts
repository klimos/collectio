import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCollectionPage } from './new-collection';

describe('NewCollection', () => {
  let component: NewCollectionPage;
  let fixture: ComponentFixture<NewCollectionPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewCollectionPage],
    }).compileComponents();

    fixture = TestBed.createComponent(NewCollectionPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
