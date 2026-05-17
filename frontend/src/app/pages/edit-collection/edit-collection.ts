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
        });

      },

      error: () => {
        // Collection not found
        this.router.navigate(['/not-found' ]);
      }
    });
  }

  updateCollection(): void {
    const payload = {
      name: this.collectionName().trim()
    };

    this.collectionService.updateCollection(this.collectionId(), payload).subscribe(() => {
      this.router.navigate(['/collection', this.collectionId()]);
    });
  }

  cancelChanges(): void {
    window.history.back();
  }

  deleteCollection(): void {
    const confirmed = confirm('Delete this collection and all its items?');
    if (!confirmed) return;

    this.collectionService.deleteCollection(this.collectionId()).subscribe(() => {
      this.router.navigate(['/collections']);
    });
  }

  deleteItem(itemId: number): void {
    const confirmed = confirm('Delete this item?');
    if (!confirmed) return;

    this.itemService.deleteItem(itemId).subscribe(() => {
      this.items.update(items =>
        items.filter(i => i.id !== itemId)
      );
    });
  }

}
