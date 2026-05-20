import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal';

@Component({
  selector: 'app-edit-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ConfirmModalComponent],
  templateUrl: './edit-item.html',
  styleUrl: './edit-item.scss',
})
export class EditItemPage implements OnInit {

  pageLoading = signal(true);
  pageError = signal(false);
  saving = signal(false);
  saveError = signal(false);
  showDeleteModal = signal(false);
  deleting = signal(false);
  deleteError = signal(false);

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

  updateItem(): void {
    const payload = {
      name: this.itemName().trim(),
      description: this.itemDescription().trim(),
      collectionId: this.collectionId(),
    };

    this.saveError.set(false);
    this.deleteError.set(false);
    this.saving.set(true);

    this.itemService.updateItem(this.itemId(), payload).subscribe({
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

  openDeleteModal(): void {
    this.showDeleteModal.set(true);
  }

  closeDeleteModal(): void {
    this.showDeleteModal.set(false);
  }

  confirmDeleteItem(): void {
    const itemId = this.itemId();
    if (!itemId) return;

    this.saveError.set(false);
    this.deleteError.set(false);
    this.deleting.set(true);

    this.itemService.deleteItem(itemId).subscribe({
      next: () => {
        this.router.navigate(['/collection', this.collectionId()]);
      },

      error: () => {
        this.deleteError.set(true);
        this.deleting.set(false);
        this.showDeleteModal.set(false);
      }
    });
  }

}
