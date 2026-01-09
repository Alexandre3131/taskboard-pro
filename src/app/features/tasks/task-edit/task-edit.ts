import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskItem } from '../../../core/services/task-service';

@Component({
  selector: 'app-task-edit',
  imports: [],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.css',
})
export class TaskEdit {
  @Input() task!: TaskItem;

  @Output() save = new EventEmitter<string>();
  @Output() cancel = new EventEmitter<void>();

  onSave(newTitle: string) {
    this.save.emit(newTitle);
  }

  onCancel() {
    this.cancel.emit();
  }
}
