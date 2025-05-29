export interface ApiError extends Error {
  response?: {
    data?: {
      message?: string;
      error?: string;
      statusCode?: number;
    };
    status?: number;
  };
  message: string;
  isAxiosError?: boolean;
}

export const formatApiError = (error: unknown): string => {
  if (error instanceof Error) {
    const apiError = error as ApiError;
    return (
      apiError.response?.data?.message || 
      apiError.response?.data?.error || 
      apiError.message || 
      'Unknown error occurred'
    );
  }
  return 'Unknown error occurred';
};
