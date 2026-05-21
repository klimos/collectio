import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal';
import { createAsyncState } from '../../shared/state/async-state';

@Component({
  selector: 'app-edit-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ConfirmModalComponent],
  templateUrl: './edit-item.html',
  styleUrl: './edit-item.scss',
})
export class EditItemPage implements OnInit {

  pageLoadState = createAsyncState(true);
  saveState = createAsyncState();
  deleteState = createAsyncState();

  showDeleteModal = signal(false);

  collectioId = signal<number>(0);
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
        this.collectioId.set(itemData.collectio.id);
        this.pageLoadState.stop();
      },

      error: error => {
        this.pageLoadState.stop();

        // Item not found - error 404
        if (error.status === 404) {
          this.router.navigate(['/not-found']);
          return;
        }

        // Handle other errors
        this.pageLoadState.fail();
      }
    });
  }

  updateItem(): void {
    const payload = {
      name: this.itemName().trim(),
      description: this.itemDescription().trim(),
      collectioId: this.collectioId(),
    };

    this.saveState.start();
    this.deleteState.reset();

    this.itemService.updateItem(this.itemId(), payload).subscribe({
      next: () => {
        this.router.navigate(['/collectio', this.collectioId()]);
      },

      error: () => {
        this.saveState.fail();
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

    this.saveState.reset();
    this.deleteState.start();

    this.itemService.deleteItem(itemId).subscribe({
      next: () => {
        this.router.navigate(['/collectio', this.collectioId()]);
      },

      error: () => {
        this.deleteState.fail();
        this.showDeleteModal.set(false);
      }
    });
  }

}
