import { Component, inject, OnInit, signal } from '@angular/core';
import { Trip } from '../../../models';
import { TripsService } from '../../../services/trips.service';
import { tap } from 'rxjs';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-destinations-list',
  imports: [MatCardModule, RouterLink],
  templateUrl: './destinations-list.component.html',
  styleUrl: './destinations-list.component.scss',
})
export class DestinationsListComponent implements OnInit {
  public readonly trips = signal<Trip[]>([]);

  private readonly tripsService = inject(TripsService);

  ngOnInit(): void {
    this.tripsService
      .getAll()
      .pipe(tap((trips) => this.trips.set(trips)))
      .subscribe();
  }
}
