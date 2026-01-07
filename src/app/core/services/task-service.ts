import { Injectable } from '@angular/core';
import { delay, of } from 'rxjs';
import { TaskItem } from '../../models/task-item';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks$: TaskItem[] = [
    { id: 1, title: 'Task 1', completed: false },
    { id: 2, title: 'Task 2', completed: true },
    { id: 3, title: 'Task 3', completed: false },
  ];

  getTasks() {
    return of(this.tasks$).pipe(delay(1000));
  }

  addTask(task: { title: string; completed: boolean }) {
    const newTask = { id: this.tasks$.length + 1, title: task.title, completed: false };
    this.tasks$.push(newTask);
    return of(newTask).pipe(delay(1000));
  }
}
