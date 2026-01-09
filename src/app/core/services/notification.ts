import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Notification {
  message$ = new BehaviorSubject<string>('');

  show(message: string) {
    this.message$.next(message);
    setTimeout(() => this.message$.next(''), 5000);
  }
}
