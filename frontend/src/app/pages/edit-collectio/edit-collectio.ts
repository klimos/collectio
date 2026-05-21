import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CollectioService } from '../../services/collectio';
import { ItemService } from '../../services/item';
import { Item } from '../../models/item';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal';

@Component({
  selector: 'app-edit-collectio',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ConfirmModalComponent],
  templateUrl: './edit-collectio.html',
  styleUrl: './edit-collectio.scss',
})
export class EditCollectioPage implements OnInit {

  pageLoading = signal(true);
  pageError = signal(false);
  saving = signal(false);
  saveError = signal(false);
  showDeleteCollectioModal = signal(false);
  deletingCollectio = signal(false);
  deleteCollectioError = signal(false);
  showDeleteItemModal = signal(false);
  deletingItem = signal(false);
  deleteItemError = signal(false);

  items = signal<Item[]>([]);
  collectioId = signal<number>(0);
  collectioName = signal<string>('');
  itemToDelete = signal<number | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService,
    private collectioService: CollectioService
  ) {}

  ngOnInit(): void {
    const collectioId = Number(this.route.snapshot.paramMap.get('collectioId'));
    this.collectioId.set(collectioId);

    this.collectioService.getCollectioById(collectioId).subscribe({
      next: collectioData => {
        // Load collection metadata
        this.collectioName.set(collectioData.name);

        // Load items only if collection exists
        this.itemService.getItems(collectioId).subscribe(itemData => {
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

  updateCollectio(): void {
    const payload = {
      name: this.collectioName().trim()
    };

    this.saveError.set(false);
    this.deleteCollectioError.set(false);
    this.deleteItemError.set(false);
    this.saving.set(true);

    this.collectioService.updateCollectio(this.collectioId(), payload).subscribe({
      next: () => {
        this.router.navigate(['/collectio', this.collectioId()]);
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

  openDeleteCollectioModal(): void {
    this.showDeleteCollectioModal.set(true);
  }

  closeDeleteCollectioModal(): void {
    this.showDeleteCollectioModal.set(false);
  }

  confirmDeleteCollectio(): void {
    this.saveError.set(false);
    this.deleteCollectioError.set(false);
    this.deleteItemError.set(false);
    this.deletingCollectio.set(true);

    this.collectioService.deleteCollectio(this.collectioId()).subscribe({
      next: () => {
        this.router.navigate(['/collectios']);
      },

      error: () => {
        this.deleteCollectioError.set(true);
        this.deletingCollectio.set(false);
        this.showDeleteCollectioModal.set(false);
      }
    });
  }

  openDeleteItemModal(itemId: number): void {
    this.itemToDelete.set(itemId);
    this.showDeleteItemModal.set(true);
  }

  closeDeleteItemModal(): void {
    this.itemToDelete.set(null);
    this.showDeleteItemModal.set(false);
  }

  confirmDeleteItem(): void {
    const itemId = this.itemToDelete();
    if (!itemId) return;
    
    this.saveError.set(false);
    this.deleteCollectioError.set(false);
    this.deleteItemError.set(false);
    this.deletingItem.set(true);

    this.itemService.deleteItem(itemId).subscribe({
      next: () => {
        this.items.update(items => items.filter(i => i.id !== itemId));
        this.deletingItem.set(false);
        this.closeDeleteItemModal();
      },

      error: () => {
        this.deleteItemError.set(true);
        this.deletingItem.set(false);
        this.closeDeleteItemModal();
      }
    });
  }

}
