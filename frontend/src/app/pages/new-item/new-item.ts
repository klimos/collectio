import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';
import { CollectioTypeService } from '../../services/collectio-type';
import { CollectioService } from '../../services/collectio';
import { AttributeDefinition } from '../../models/attribute-definition';
import { createAsyncState } from '../../shared/state/async-state';

@Component({
  selector: 'app-new-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './new-item.html',
  styleUrl: './new-item.scss',
})
export class NewItemPage implements OnInit {

  pageLoadState = createAsyncState(true);
  saveState = createAsyncState();

  name = signal('');
  description = signal('');
  collectioId: number;
  attributeDefinitions = signal<AttributeDefinition[]>([]);
  attributeValues: Record<number, string> = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService,
    private collectioService: CollectioService,
    private collectioTypeService: CollectioTypeService
  ) {
    this.collectioId = Number(this.route.snapshot.paramMap.get('collectioId'));
  }

  ngOnInit(): void {
    this.collectioService.getCollectioById(this.collectioId).subscribe({
      next: collectioData => {
        this.collectioTypeService.getCollectioTypeById(collectioData.collectioType.id).subscribe({
          next: typeData => {
            this.attributeDefinitions.set(typeData.attributes);
            this.pageLoadState.stop();
          },

          error: () => {
            this.pageLoadState.fail();
          }
        });
      },

      error: error => {
        this.pageLoadState.stop();
        if (error.status === 404) {
          this.router.navigate(['/not-found']);
          return;
        }
        this.pageLoadState.fail();
      }
    });
  }

  setAttribute(id: number, value: string): void {
    this.attributeValues[id] = value;
  }

  createItem(): void {
    const trimmedName = this.name().trim();
    if (!trimmedName) return;

    const payload = {
      name: trimmedName,
      description: this.description().trim(),
      collectioId: this.collectioId,
      attributes: Object.entries(this.attributeValues)
        .filter(([_, v]) => v.trim() !== '')
        .map(([id, value]) => ({
          attributeDefinitionId: Number(id),
          value: value.trim()
        }))
    };

    this.saveState.start();
    this.itemService.createItem(payload).subscribe({
      next: () => {
        this.router.navigate(['/collectio', this.collectioId]);
      },

      error: () => {
        this.saveState.fail();
      }
    });
  }

}
