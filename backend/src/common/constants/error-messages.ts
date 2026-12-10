export const ERROR_MESSAGES = {
  API_KEY_MISSING: 'API key is not configured',
  API_KEY_INVALID: 'Invalid API key',
  EXTERNAL_API_REQUEST_FAILED: 'External API request failed',
  DESTINATION_NOT_FOUND: 'Destination not found',
  TRIP_ID_INVALID: 'Invalid trip ID',
  TRIP_NOT_FOUND: (id: string) => `Trip with ID ${id} not found`,
  INTERNAL_SERVER_ERROR: 'Internal server error',
};
