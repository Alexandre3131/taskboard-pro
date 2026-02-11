import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TaskItem, TaskService } from '../../../core/services/task-service';
import { AsyncPipe } from '@angular/common';
import { TaskHighlight } from '../task-highlight/task-highlight';
import { TaskStats } from '../task-stats/task-stats';
import { NotificationsPage } from "../../notifications/notifications-page/notifications-page";
import { TaskEdit } from '../task-edit/task-edit';

@Component({
  selector: 'app-tasks-page',
  imports: [AsyncPipe, TaskStats, NotificationsPage, TaskHighlight, TaskEdit],
  templateUrl: './tasks-page.html',
  styleUrl: './tasks-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksPage {
  private taskService = inject(TaskService);
  tasks$ = this.taskService.tasks$;

  highlightedTask: TaskItem | null = null;
  editingTask: TaskItem | null = null;

  addTask(title: string) {
    if (title.trim()) {
      this.taskService.addTask(title).subscribe();
    }
  }

  highlight(task: TaskItem): void {
    this.highlightedTask = task;
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe();
  }

  finishTask(id: number) {
    this.taskService.finishTask(id);
  }

  editTask(task: TaskItem): void {
    this.editingTask = task;
  }

  updateTask(data: { id: number; title: string }): void {
    this.taskService.updateTask(data.id, data.title);
    this.editingTask = null;
  }

  cancelEdit(): void {
    this.editingTask = null;
  }
}
