import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';
import { Item } from '../../models/item';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule, RouterModule, ConfirmModalComponent],
  templateUrl: './item.html',
  styleUrl: './item.scss',
})
export class ItemPage implements OnInit {

  pageLoading = signal(true);
  pageError = signal(false);
  showDeleteModal = signal(false);
  deleting = signal(false);
  deleteError = signal(false);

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
        this.pageLoading.set(false);
      },

      error: error => {
        this.pageLoading.set(false);

        // Item not found - error 404
        if (error.status === 404) {
          this.router.navigate(['/not-found']);
          return;
        }

        // Handle other errors
        this.pageError.set(true);
      }
    });
  }

  openDeleteModal(): void {
    this.showDeleteModal.set(true);
  }

  closeDeleteModal(): void {
    this.showDeleteModal.set(false);
  }

  confirmDeleteItem(): void {
    const itemData = this.item();
    if (!itemData) return;

    this.deleting.set(true);
    this.itemService.deleteItem(itemData.id).subscribe({
      next: () => {
        this.router.navigate(['/collection', itemData.collection.id]);
      },

      error: () => {
        this.deleteError.set(true);
        this.deleting.set(false);
        this.showDeleteModal.set(false);
      }
    });
  }

}
