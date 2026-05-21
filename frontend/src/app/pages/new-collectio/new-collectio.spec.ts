import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCollectioPage } from './new-collectio';

describe('NewCollectio', () => {
  let component: NewCollectioPage;
  let fixture: ComponentFixture<NewCollectioPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewCollectioPage],
    }).compileComponents();

    fixture = TestBed.createComponent(NewCollectioPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
