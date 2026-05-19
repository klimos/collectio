import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CollectionService } from '../../services/collection';

@Component({
  selector: 'app-new-collection',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './new-collection.html',
  styleUrl: './new-collection.scss',
})
export class NewCollectionPage {

  saving = signal(false);
  saveError = signal(false);

  name = signal('');

  constructor(
    private collectionService: CollectionService,
    private router: Router
  ) {}

  createCollection(): void {
    const trimmedName = this.name().trim();
    if (!trimmedName) return;

    const payload = {
      name: trimmedName
    };

    this.saving.set(true);
    this.collectionService.createCollection(payload).subscribe({
      next: () => {
        this.router.navigate(['/collections']);
      },

      error: () => {
        this.saveError.set(true);
        this.saving.set(false);
      }
    });
  }

}
