import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CollectioTypeService } from '../../services/collectio-type';
import { ItemService } from '../../services/item';
import { AttributeDefinition } from '../../models/attribute-definition';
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
  attributeDefinitions = signal<AttributeDefinition[]>([]);
  attributeValues: Record<number, string> = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService,
    private collectioTypeService: CollectioTypeService
  ) {}

  ngOnInit(): void {
    const itemId = Number(this.route.snapshot.paramMap.get('itemId'));
    this.itemId.set(itemId);

    this.itemService.getItemById(itemId).subscribe({
      next: itemData => {
        this.itemName.set(itemData.name);
        this.itemDescription.set(itemData.description ?? '');
        this.collectioId.set(itemData.collectio.id);

        // Load attribute definitions for this collectio type
        this.collectioTypeService.getCollectioTypeById(
          itemData.collectio.collectioTypeId
        ).subscribe({
          next: typeData => {
            this.attributeDefinitions.set(typeData.attributes);

            // Pre-populate existing attribute values
            itemData.attributes.forEach(attr => {
              this.attributeValues[attr.attributeDefinitionId] = attr.value;
            });

            this.pageLoadState.stop();
          },

          error: () => {
            this.pageLoadState.fail();
          },
        });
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

  setAttribute(id: number, value: string): void {
    this.attributeValues[id] = value;
  }

  updateItem(): void {
    const payload = {
      name: this.itemName().trim(),
      description: this.itemDescription().trim(),
      collectioId: this.collectioId(),
      attributes: Object.entries(this.attributeValues)
        .filter(([_, v]) => v.trim() !== '')
        .map(([id, value]) => ({
          attributeDefinitionId: Number(id),
          value: value.trim()
        }))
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
