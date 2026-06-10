import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CollectioService } from '../../services/collectio';
import { ItemService } from '../../services/item';
import { CollectioTypeService } from '../../services/collectio-type';
import { CollectioType } from '../../models/collectio-type';
import { Item } from '../../models/item';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal';
import { createAsyncState } from '../../shared/state/async-state';

@Component({
  selector: 'app-edit-collectio',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ConfirmModalComponent],
  templateUrl: './edit-collectio.html',
  styleUrl: './edit-collectio.scss',
})
export class EditCollectioPage implements OnInit {

  pageLoadState = createAsyncState(true);
  saveState = createAsyncState();
  deleteCollectioState = createAsyncState();
  deleteItemState = createAsyncState();

  showDeleteCollectioModal = signal(false);
  showDeleteItemModal = signal(false);

  items = signal<Item[]>([]);
  collectioId = signal<number>(0);
  collectioName = signal<string>('');
  collectioTypeId = signal<number>(0);
  collectioTypes = signal<CollectioType[]>([]);
  hasItems = signal(false);
  itemToDelete = signal<number | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService,
    private collectioService: CollectioService,
    private collectioTypeService: CollectioTypeService
  ) {}

  ngOnInit(): void {
    const collectioId = Number(this.route.snapshot.paramMap.get('collectioId'));
    this.collectioId.set(collectioId);

    this.collectioTypeService.getCollectioTypes().subscribe({
      next: typeData => {
        // Load types of collections
        this.collectioTypes.set(typeData);

        this.collectioService.getCollectioById(collectioId).subscribe({
          next: collectioData => {
            // Load collection metadata
            this.collectioName.set(collectioData.name);
            this.collectioTypeId.set(collectioData.collectioType.id);
            this.hasItems.set(collectioData.itemCount > 0);

            // Load items only if collection exists
            this.itemService.getItems(collectioId).subscribe(itemData => {
              this.items.set(itemData);
              this.pageLoadState.stop();
            });
          },

          error: error => {
            this.pageLoadState.stop();

            // Collection not found - error 404
            if (error.status === 404) {
              this.router.navigate(['/not-found']);
              return;
            }
          }
        });
      },

      // Handle other errors
      error: () => {
        this.pageLoadState.fail();
      }
    });
  }

  updateCollectio(): void {
    const payload = {
      name: this.collectioName().trim(),
      collectioTypeId: this.collectioTypeId()
    };

    this.saveState.start();
    this.deleteCollectioState.reset();
    this.deleteItemState.reset();

    this.collectioService.updateCollectio(this.collectioId(), payload).subscribe({
      next: () => {
        this.router.navigate(['/collectio', this.collectioId()]);
      },

      error: () => {
        this.saveState.fail();      }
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
    this.saveState.reset();
    this.deleteCollectioState.start();
    this.deleteItemState.reset();

    this.collectioService.deleteCollectio(this.collectioId()).subscribe({
      next: () => {
        this.router.navigate(['/collectios']);
      },

      error: () => {
        this.deleteCollectioState.fail();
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

    this.saveState.reset();
    this.deleteCollectioState.reset();
    this.deleteItemState.start();

    this.itemService.deleteItem(itemId).subscribe({
      next: () => {
        this.items.update(items => items.filter(i => i.id !== itemId));
        this.deleteItemState.stop();
        this.closeDeleteItemModal();
      },

      error: () => {
        this.deleteItemState.fail();
        this.closeDeleteItemModal();
      }
    });
  }

}
