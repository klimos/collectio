import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CollectioService } from '../../services/collectio';
import { Collectio } from '../../models/collectio';
import { createAsyncState } from '../../shared/state/async-state';

@Component({
  selector: 'app-collectios',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './collectios.html',
  styleUrl: './collectios.scss',
})
export class CollectiosPage implements OnInit {

  pageLoadState = createAsyncState(true);

  collectios = signal<Collectio[]>([]);

  constructor(
    private collectioService: CollectioService
  ) {}

  ngOnInit(): void {
    this.collectioService.getCollectios().subscribe({
      next: data => {
        data.sort((a, b) =>  a.name.localeCompare(b.name));
        this.collectios.set(data);
        this.pageLoadState.stop();
      },

      error: () => {
        this.pageLoadState.fail();
      }
    });
  }

}
