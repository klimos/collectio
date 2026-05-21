import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CollectioService } from '../../services/collectio';

@Component({
  selector: 'app-new-collectio',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './new-collectio.html',
  styleUrl: './new-collectio.scss',
})
export class NewCollectioPage {

  saving = signal(false);
  saveError = signal(false);

  name = signal('');

  constructor(
    private collectioService: CollectioService,
    private router: Router
  ) {}

  createCollectio(): void {
    const trimmedName = this.name().trim();
    if (!trimmedName) return;

    const payload = {
      name: trimmedName
    };

    this.saving.set(true);
    this.collectioService.createCollectio(payload).subscribe({
      next: () => {
        this.router.navigate(['/collectios']);
      },

      error: () => {
        this.saveError.set(true);
        this.saving.set(false);
      }
    });
  }

}
