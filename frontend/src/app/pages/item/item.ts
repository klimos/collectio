import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';
import { Item } from '../../models/item';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item.html',
  styleUrl: './item.scss',
})
export class ItemPage implements OnInit {

  item = signal<Item | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService
  ) {}

  ngOnInit(): void {
    const itemId = Number(this.route.snapshot.paramMap.get('itemId'));

    this.itemService.getItemById(itemId).subscribe({
      next: itemData => {
        // Load item metadata
        this.item.set(itemData);
      },

      error: () => {
        // Item not found
        this.router.navigate(['/not-found']);
      }
    });
  }

  deleteItem(): void {
    const itemData = this.item();
    if (!itemData) return;

    const confirmed = confirm('Delete this item?');
    if (!confirmed) return;

    this.itemService.deleteItem(itemData.id).subscribe(() => {
      this.router.navigate(['/collection', itemData.collection.id]);
    });
  }

}
