import { Routes } from '@angular/router';
import { LayoutComponent } from '../core/components/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('../core/features/destinations/destinations-list/destinations-list.component').then(
            (m) => m.DestinationsListComponent,
          ),
      },
      {
        path: 'new-destination',
        loadComponent: () =>
          import('../core/features/destinations/add-destination/add-destination.component').then(
            (m) => m.AddDestinationComponent
          ),
      },
    ],
  },
];
