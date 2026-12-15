export type TripPeriodType = 'month' | 'dateRange';

interface BaseTrip {
  _id: string;
  destination: string;
  name?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type Trip =
  | (BaseTrip & {
      periodType: 'month';
      month: number;
      year: number;
    })
  | (BaseTrip & {
      periodType: 'dateRange';
      startDate: string;
      endDate: string;
    });

export interface CreateTripRequest {
  destination: string;
  name?: string;
  notes?: string;
  periodType?: TripPeriodType;
  month?: number;
  year?: number;
  startDate?: string;
  endDate?: string;
}

export type UpdateTripRequest = Partial<CreateTripRequest>;
