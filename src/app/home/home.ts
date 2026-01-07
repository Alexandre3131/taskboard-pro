import { Component, inject } from '@angular/core';
import { TaskService } from '../core/services/task-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private taskService = inject(TaskService);
  tasks$ = this.taskService.getTasks();

  count = 0;
  intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.count++;
      console.log(this.count);
    }, 500);
  }

  ngOnDestroy() {
    console.log('Home component destroyed');
    clearInterval(this.intervalId);
  }

  addTask(title: string) {
    if (!title) return;

    this.taskService.addTask({ title, completed: false }).subscribe({
      next: () => (this.tasks$ = this.taskService.getTasks()),
      error: (err) => console.error('Failed to add task', err),
    });
  }
}
