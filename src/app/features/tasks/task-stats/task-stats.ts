import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TaskService } from '../../../core/services/task-service';
import { map } from 'rxjs';
import { AsyncPipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-task-stats',
  imports: [AsyncPipe, DecimalPipe],
  templateUrl: './task-stats.html',
  styleUrl: './task-stats.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskStats {
   private taskService = inject(TaskService);

  stats$ = this.taskService.tasks$.pipe(
    map(tasks => {
      const total = tasks.length;
      const completed = tasks.filter(t => t.completed).length;
      const pending = total - completed;

      const percentage = total > 0 ? (completed / total) * 100 : 0;

      return { total, completed, pending, percentage };
    })
  );
}
