import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CollectionService } from '../../services/collection';
import { Collection } from '../../models/collection';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './collections.html',
  styleUrl: './collections.scss',
})
export class CollectionsPage implements OnInit {

  collections = signal<Collection[]>([]);

  constructor(
    private collectionService: CollectionService
  ) {}

  ngOnInit(): void {
    this.collectionService.getCollections().subscribe(data => {
      data.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      this.collections.set(data);
    });
  }

}
