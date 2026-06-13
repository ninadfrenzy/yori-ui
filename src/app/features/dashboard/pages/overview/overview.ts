import { Component, inject } from '@angular/core';
import { DailyCanvas } from '../../components/daily-canvas/daily-canvas';
import { MasterTasks } from '../../components/master-tasks/master-tasks';
import { ScheduleTasks } from '../../components/schedule-tasks/schedule-tasks';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-overview',
  imports: [DailyCanvas,MasterTasks,ScheduleTasks],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class Overview {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Expose the current logged-in user stream for your header profile details if needed
  currentUser$ = this.authService.currentUser$;
  onLogOut(): void {
    this.authService.logOut().subscribe({
      next: () => {
        // Session destroyed safely. Send the user back to the zen login screen
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('An error occurred while closing your journal session:', err);
      }
    });
  }
}
