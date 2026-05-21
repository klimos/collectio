import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CollectioService } from '../../services/collectio';
import { Collectio } from '../../models/collectio';

@Component({
  selector: 'app-collectios',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './collectios.html',
  styleUrl: './collectios.scss',
})
export class CollectiosPage implements OnInit {

  pageLoading = signal(true);
  pageError = signal(false);

  collectios = signal<Collectio[]>([]);

  constructor(
    private collectioService: CollectioService
  ) {}

  ngOnInit(): void {
    this.collectioService.getCollectios().subscribe({
      next: data => {
        data.sort((a, b) =>  a.name.localeCompare(b.name));
        this.collectios.set(data);
        this.pageLoading.set(false);
      },

      error: () => {
        this.pageLoading.set(false);
        this.pageError.set(true);
      }
    });
  }

}
