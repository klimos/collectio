import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-edit-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-item.html',
  styleUrl: './edit-item.scss',
})
export class EditItemPage implements OnInit {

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
    const itemId = Number(
      this.route.snapshot.paramMap.get('itemId')
    );

    this.itemId.set(itemId);

    this.itemService.getItem(itemId).subscribe(item => {
      this.itemName.set(item.name);
      this.itemDescription.set(
        item.description ?? ''
      );

      this.collectionId.set(
        item.collection.id
      );
    });
  }

  updateItem(): void {
    this.itemService.updateItem(
      this.itemId(),{
        name: this.itemName().trim(),
        description: this.itemDescription().trim(),
        collectionId: this.collectionId(),
      }
    ).subscribe(() => {
      this.router.navigate([
        '/collection',
        this.collectionId(),
      ]);
    });
  }

  cancelChanges(): void {
    window.history.back();
  }

}
