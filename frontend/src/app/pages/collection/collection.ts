import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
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

  constructor(
    private route: ActivatedRoute,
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

}
