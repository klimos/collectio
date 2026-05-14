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

  items = signal<Item[]>([]);
  collectionId = signal<number>(0);
  collectionName = signal<string>('');
  editMode = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService,
    private collectionService: CollectionService
  ) {}

  ngOnInit(): void {
    const collectionId = Number(
      this.route.snapshot.paramMap.get('collectionId')
    );

    this.collectionId.set(collectionId);

    // Load items
    this.itemService.getItems(collectionId).subscribe(data => {
      this.items.set(data);
    });

    // Load collection metadata
    this.collectionService.getCollections().subscribe(cols => {
      const collection = cols.find(c => c.id === collectionId);

      if (collection) {
        this.collectionName.set(collection.name);
      }
    });
  }

  deleteCollection(): void {
    const confirmed = confirm(
      'Delete this collection and all its items?'
    );

    if (!confirmed) {
      return;
    }

    this.collectionService
      .deleteCollection(this.collectionId())
      .subscribe(() => {
        this.router.navigate(['/collections']);
      });
  }

  deleteItem(itemId: number): void {
    const confirmed = confirm(
      'Delete this item?'
    );

    if (!confirmed) {
      return;
    }

    this.itemService.deleteItem(itemId)
      .subscribe(() => {
        this.items.update(items =>
          items.filter(i => i.id !== itemId)
        );
      });
  }

  toggleEditMode(): void {
    this.editMode.update(value => !value);
  }

}
