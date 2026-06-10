import { TestBed } from '@angular/core/testing';
import { CollectioTypeService } from './collectio-type';

describe('CollectioTypeService', () => {
  let service: CollectioTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CollectioTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
