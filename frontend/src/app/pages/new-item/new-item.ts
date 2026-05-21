import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-new-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './new-item.html',
  styleUrl: './new-item.scss',
})
export class NewItemPage {

  saving = signal(false);
  saveError = signal(false);

  name = signal('');
  description = signal('');
  collectioId: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService
  ) {
    this.collectioId = Number(this.route.snapshot.paramMap.get('collectioId'));
  }

  createItem(): void {
    const trimmedName = this.name().trim();
    if (!trimmedName) return;

    const payload = {
      name: trimmedName,
      description: this.description().trim(),
      collectioId: this.collectioId,
    };

    this.saving.set(true);
    this.itemService.createItem(payload).subscribe({
      next: () => {
        this.router.navigate(['/collectio', this.collectioId]);
      },

      error: () => {
        this.saveError.set(true);
        this.saving.set(false);
      }
    });
  }

}
