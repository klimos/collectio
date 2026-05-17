import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-edit-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-item.html',
  styleUrl: './edit-item.scss',
})
export class EditItemPage implements OnInit {

  collectionId = signal<number>(0);
  itemId = signal<number>(0);
  itemName = signal('');
  itemDescription = signal('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService
  ) {}

  ngOnInit(): void {
    const itemId = Number(this.route.snapshot.paramMap.get('itemId'));
    this.itemId.set(itemId);

    this.itemService.getItemById(itemId).subscribe({
      next: itemData => {
        // Load item metadata
        this.itemName.set(itemData.name);
        this.itemDescription.set(itemData.description ?? '');
        this.collectionId.set(itemData.collection.id);
      },

      error: () => {
        // Item not found
        this.router.navigate(['/not-found']);
      }
    });
  }

  updateItem(): void {
    const payload = {
      name: this.itemName().trim(),
      description: this.itemDescription().trim(),
      collectionId: this.collectionId(),
    };
    
    this.itemService.updateItem(this.itemId(), payload).subscribe(() => {
      this.router.navigate(['/collection', this.collectionId()]);
    });
  }

  cancelChanges(): void {
    window.history.back();
  }

}
