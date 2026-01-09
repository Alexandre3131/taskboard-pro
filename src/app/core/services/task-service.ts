import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, delay, Observable, of, tap } from 'rxjs';
import { Notification } from './notification';

export interface TaskItem {
  id: number;
  title: string;
  completed: boolean;
}
@Injectable({
  providedIn: 'root',
})

export class TaskService {
  private tasksSubject = new BehaviorSubject<TaskItem[]>([]);
  tasks$ = this.tasksSubject.asObservable();

  private notificationService = inject(Notification);

  addTask(title: string): Observable<TaskItem> {
    const currentTasks = this.tasksSubject.value;

    const newTask: TaskItem = {
      id: currentTasks.length + 1,
      title: title,
      completed: false
    };

    const updatedTasks = [...currentTasks, newTask];

    this.tasksSubject.next(updatedTasks);

    return of(newTask).pipe(
      delay(1000),
      tap(() => this.notificationService.show(`Tâche "${title}" ajoutée !`))
    );
  }

  deleteTask(id: number) {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.filter(t => t.id !== id);
    this.tasksSubject.next(updatedTasks);

    return of(true).pipe(
      tap(() => this.notificationService.show('Tâche supprimée avec succès'))
    );
  }

  finishTask(id: number) {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.map(t => {
      if (t.id === id) {
        return { ...t, completed: true };
      }
      return t;
    });
    this.tasksSubject.next(updatedTasks);
  }

  updateTask(id: number, newTitle: string) {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.map(t => 
      t.id === id ? { ...t, title: newTitle } : t
    );
    this.tasksSubject.next(updatedTasks);
  }

  clearTasks(): void {
    this.tasksSubject.next([]);
    // this.nextId = 1;
  }

  getTasks(): TaskItem[] {
    return this.tasksSubject.value;
  }
}
