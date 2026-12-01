import { Component, computed, inject, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  FormGroupDirective,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MonthDatepickerFormatDirective } from '../../../directives/month-datepicker-format.directive';
import { MatButton } from '@angular/material/button';
import { TripsService } from '../../../services/trips.service';
import { NonNullableFormBuilder } from '@angular/forms';
import { CreateTripRequest, TripPeriodType } from '../../../models';
import { tap } from 'rxjs';

@Component({
  selector: 'app-add-destination',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonToggleModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButton,
    MatIconModule,
    MatDatepicker,
    MonthDatepickerFormatDirective,
  ],
  templateUrl: './add-destination.component.html',
  styleUrl: './add-destination.component.scss',
})
export class AddDestinationComponent {
  private readonly formDirective = viewChild(FormGroupDirective);

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly tripsService = inject(TripsService);

  public destinationForm = this.fb.group({
    destination: this.fb.control<string>('', [Validators.required, Validators.minLength(2)]),
    name: this.fb.control<string>(''),
    periodType: this.fb.control<TripPeriodType | null>(null),
    month: this.fb.control<Date | null>(null),
    year: this.fb.control<string>(''),
    startDate: this.fb.control<Date | null>(null),
    endDate: this.fb.control<Date | null>(null),
    notes: this.fb.control<string>(''),
  });

  public minDate = new Date();
  public minMonthDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

  private periodType = toSignal(this.destinationForm.controls.periodType.valueChanges);

  public isMonthPeriod = computed(() => this.periodType() === 'month');
  public isDateRangePeriod = computed(() => this.periodType() === 'dateRange');

  public onMonthSelected(date: Date, datepicker: MatDatepicker<Date>) {
    this.destinationForm.controls.month.setValue(date);
    datepicker.close();
  }

  public onSubmit(): void {
    const destination = this.destinationForm.controls.destination.value.trim();

    if (this.destinationForm.invalid || !destination) {
      return;
    }

    const request = this.toCreateTripRequest();

    this.tripsService
      .create(request)
      .pipe(tap(() => this.formDirective()?.resetForm()))
      .subscribe();
  }

  private toCreateTripRequest(): CreateTripRequest {
    const form = this.destinationForm.getRawValue();

    const request: CreateTripRequest = {
      destination: form.destination.trim(),
    };

    if (form.name.trim()) request.name = form.name.trim();
    if (form.notes.trim()) request.notes = form.notes.trim();
    if (form.periodType) request.periodType = form.periodType;

    if (form.periodType === 'month') {
      request.month = form.month!.getMonth() + 1;
      request.year = Number(form.year);
    }

    if (form.periodType === 'dateRange') {
      request.startDate = form.startDate!.toISOString();
      request.endDate = form.endDate!.toISOString();
    }

    return request;
  }
}
