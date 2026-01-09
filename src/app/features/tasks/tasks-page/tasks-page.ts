import { Component, inject, ViewChild, ViewContainerRef } from '@angular/core';
import { TaskItem, TaskService } from '../../../core/services/task-service';
import { AsyncPipe } from '@angular/common';
import { TaskHighlight } from '../task-highlight/task-highlight';
import { TaskEdit } from '../task-edit/task-edit';
import { TaskStats } from '../task-stats/task-stats';
import { NotificationsPage } from "../../notifications/notifications-page/notifications-page";

@Component({
  selector: 'app-tasks-page',
  imports: [AsyncPipe, TaskStats, NotificationsPage],
  templateUrl: './tasks-page.html',
  styleUrl: './tasks-page.css',
})
export class TasksPage {
  @ViewChild('highlightContainer', { read: ViewContainerRef})
  container!: ViewContainerRef;

  @ViewChild('editContainer', { read: ViewContainerRef})
  editContainer!: ViewContainerRef;

  highlight(task: TaskItem) {
    this.container.clear();
    const ref = this.container.createComponent(TaskHighlight);
    ref.instance.title = task.title;
  }

  private taskService = inject(TaskService);
  tasks$ = this.taskService.tasks$;

  addTask(title: string) {
    this.taskService.addTask(title).subscribe();
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe();
  }

  finishTask(id: number) {
    this.taskService.finishTask(id);
  }

  editTask(task: TaskItem) {
    this.editContainer.clear();
    const ref = this.editContainer.createComponent(TaskEdit);
    ref.instance.task = task;

    ref.instance.save.subscribe((newTitle: string) => {
      this.taskService.updateTask(task.id, newTitle);
      this.editContainer.clear();
    });

    ref.instance.cancel.subscribe(() => {
      this.editContainer.clear();
    });
  }
}
