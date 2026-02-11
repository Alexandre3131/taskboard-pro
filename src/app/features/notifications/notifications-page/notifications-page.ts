import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Notification } from '../../../core/services/notification';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-notifications-page',
  imports: [AsyncPipe],
  templateUrl: './notifications-page.html',
  styleUrl: './notifications-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationsPage {
  message$ = inject(Notification).message$;
}
