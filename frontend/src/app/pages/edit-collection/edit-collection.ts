import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CollectionService } from '../../services/collection';
import { ItemService } from '../../services/item';
import { Item } from '../../models/item';

@Component({
  selector: 'app-edit-collection',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-collection.html',
  styleUrl: './edit-collection.scss',
})
export class EditCollectionPage implements OnInit {

  pageLoading = signal(true);
  pageError = signal(false);
  saving = signal(false);
  saveError = signal(false);
  deletingCollection = signal(false);
  deleteCollectionError = signal(false);
  deletingItem = signal(false);
  deleteItemError = signal(false);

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

  updateCollection(): void {
    const payload = {
      name: this.collectionName().trim()
    };

    this.saveError.set(false);
    this.deleteCollectionError.set(false);
    this.deleteItemError.set(false);
    this.saving.set(true);

    this.collectionService.updateCollection(this.collectionId(), payload).subscribe({
      next: () => {
        this.router.navigate(['/collection', this.collectionId()]);
      },

      error: () => {
        this.saveError.set(true);
        this.saving.set(false);
      }
    });
  }

  cancelChanges(): void {
    window.history.back();
  }

  deleteCollection(): void {
    const confirmed = confirm('Delete this collection and all its items?');
    if (!confirmed) return;

    this.saveError.set(false);
    this.deleteCollectionError.set(false);
    this.deleteItemError.set(false);
    this.deletingCollection.set(true);

    this.collectionService.deleteCollection(this.collectionId()).subscribe({
      next: () => {
        this.router.navigate(['/collections']);
      },

      error: () => {
        this.deleteCollectionError.set(true);
        this.deletingCollection.set(false);
      }
    });
  }

  deleteItem(itemId: number): void {
    const confirmed = confirm('Delete this item?');
    if (!confirmed) return;

    this.saveError.set(false);
    this.deleteCollectionError.set(false);
    this.deleteItemError.set(false);
    this.deletingItem.set(true);

    this.itemService.deleteItem(itemId).subscribe({
      next: () => {
        this.items.update(items => items.filter(i => i.id !== itemId));
      },

      error: () => {
        this.deleteItemError.set(true);
        this.deletingItem.set(false);
      }
    });
  }

}
