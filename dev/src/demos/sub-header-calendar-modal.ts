import { Component, ViewChild } from '@angular/core';

@Component({
    template: `
  <ion-calendar-modal #calendar>
    <div sub-header [style.backgroundColor]="'white'">
      <label>Date seleted: </label>
      @for (d of calendar.datesTemp; track d; let i = $index) {
        <span>
          @if (d) {
            <ion-button [color]="calendar._d.color" (click)="toDate(d.time)">{{d.time | date: 'dd/MM/yyyy'}}</ion-button>
          }
        </span>
      }
    </div>
  </ion-calendar-modal>
  `,
    standalone: false
})
export class SubHeaderCalendarModal {
  toDate(p) {
    console.log(p);
  }
}
