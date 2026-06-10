import { TestBed } from '@angular/core/testing';
import { CollectioService } from './collectio';

describe('CollectioService', () => {
  let service: CollectioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CollectioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
