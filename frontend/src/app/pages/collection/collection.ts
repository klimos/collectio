import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CollectionService } from '../../services/collection';
import { ItemService } from '../../services/item';
import { Item } from '../../models/item';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './collection.html',
  styleUrl: './collection.scss',
})
export class CollectionPage implements OnInit {

  pageLoading = signal(true);
  pageError = signal(false);

  items = signal<Item[]>([]);
  collectionId = signal<number>(0);
  collectionName = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService,
    private collectionService: CollectionService
  ) {}

  ngOnInit(): void {
    const collectionId = Number(this.route.snapshot.paramMap.get('collectionId'));
    this.collectionId.set(collectionId);

    this.collectionService.getCollectionById(collectionId).subscribe({
      next: collectionData => {
        // Load collection metadata
        this.collectionName.set(collectionData.name);

        // Load items only if collection exists
        this.itemService.getItems(collectionId).subscribe(itemData => {
          this.items.set(itemData);
          this.pageLoading.set(false);
        });
      },

      error: error => {
        this.pageLoading.set(false);

          // Collection not found - error 404
          if (error.status === 404) {
            this.router.navigate(['/not-found']);
            return;
          }

          // Handle other errors
          this.pageError.set(true);
      }
    });
  }

}
