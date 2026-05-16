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

    this.collectionService.createCollection(payload).subscribe(() => {
      this.router.navigate(['/collections']);
    });
  }

}
