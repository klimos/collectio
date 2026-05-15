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

  name = signal('');
  description = signal('');
  collectionId: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService
  ) {
    this.collectionId = Number(
      this.route.snapshot.paramMap.get('collectionId')
    );
  }

  createItem(): void {
    const trimmedName = this.name().trim();

    if (!trimmedName) {
      return;
    }

    this.itemService.createItem({
      name: trimmedName,
      description: this.description().trim(),
      collectionId: this.collectionId,
    }).subscribe(() => {
      this.router.navigate([
        '/collection',
        this.collectionId
      ]);
    });
  }

}
