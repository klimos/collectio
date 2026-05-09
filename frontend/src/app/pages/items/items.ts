import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ItemService } from '../../services/item';
import { CollectionService } from '../../services/collection';
import { Item } from '../../models/item';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './items.html',
  styleUrl: './items.scss',
})
export class Items implements OnInit {

  items = signal<Item[]>([]);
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
