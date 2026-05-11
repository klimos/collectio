import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ItemService } from '../../services/item';
import { Item } from '../../models/item';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item.html',
  styleUrl: './item.scss',
})
export class ItemPage implements OnInit {

  item = signal<Item | null>(null);

  constructor(
    private route: ActivatedRoute,
    private itemService: ItemService
  ) {}

  ngOnInit(): void {
    const itemId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.itemService.getItem(itemId).subscribe(data => {
      this.item.set(data);
    });

  }

}
