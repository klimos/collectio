import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CollectioService } from '../../services/collectio';
import { ItemService } from '../../services/item';
import { Item } from '../../models/item';

@Component({
  selector: 'app-collectio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './collectio.html',
  styleUrl: './collectio.scss',
})
export class CollectioPage implements OnInit {

  pageLoading = signal(true);
  pageError = signal(false);

  items = signal<Item[]>([]);
  collectioId = signal<number>(0);
  collectioName = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService,
    private collectioService: CollectioService
  ) {}

  ngOnInit(): void {
    const collectioId = Number(this.route.snapshot.paramMap.get('collectioId'));
    this.collectioId.set(collectioId);

    this.collectioService.getCollectioById(collectioId).subscribe({
      next: collectioData => {
        // Load collectio metadata
        this.collectioName.set(collectioData.name);

        // Load items only if collection exists
        this.itemService.getItems(collectioId).subscribe(itemData => {
          this.items.set(itemData);
          this.pageLoading.set(false);
        });
      },

      error: error => {
        this.pageLoading.set(false);

          // Collection not found - error 404
          if (error.status === 404) {
            this.router.navigate(['/not-found']);
            return;
          }

          // Handle other errors
          this.pageError.set(true);
      }
    });
  }

}
