import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CollectioService } from '../../services/collectio';
import { CollectioTypeService } from '../../services/collectio-type';
import { CollectioType } from '../../models/collectio-type';
import { createAsyncState } from '../../shared/state/async-state';

@Component({
  selector: 'app-new-collectio',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './new-collectio.html',
  styleUrl: './new-collectio.scss',
})
export class NewCollectioPage implements OnInit {

  pageLoadState = createAsyncState(true);
  saveState = createAsyncState();

  name = signal('');
  collectioTypes = signal<CollectioType[]>([]);
  selectedCollectioTypeId = signal<number | null>(null);

  constructor(
    private collectioService: CollectioService,
    private collectioTypeService: CollectioTypeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.collectioTypeService.getCollectioTypes().subscribe({
      next: typeData => {
        // Load types of collections
        this.collectioTypes.set(typeData);
        if (typeData.length === 1) {
          this.selectedCollectioTypeId.set(typeData[0].id);
        }
        this.pageLoadState.stop();
      },

      error: () => {
        this.pageLoadState.fail();
      }
    });
  }

  createCollectio(): void {
    const trimmedName = this.name().trim();
    const typeId = this.selectedCollectioTypeId();
    if (!trimmedName || !typeId) return;

    const payload = {
      name: trimmedName,
      collectioTypeId: typeId
    };

    this.saveState.start();

    this.collectioService.createCollectio(payload).subscribe({
      next: () => {
        this.router.navigate(['/collectios']);
      },

      error: () => {
        this.saveState.fail();
      }
    });
  }

}
