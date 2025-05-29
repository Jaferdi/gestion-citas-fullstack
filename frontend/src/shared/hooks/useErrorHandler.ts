import { ApiError, formatApiError } from '@/domain/interfaces/ApiError';

export const useErrorHandler = () => {
  const handleError = (error: unknown, context: string): string => {
    const errorMessage = formatApiError(error);
    console.error(`Error in ${context}:`, errorMessage);
    return errorMessage;
  };

  return { handleError };
};
