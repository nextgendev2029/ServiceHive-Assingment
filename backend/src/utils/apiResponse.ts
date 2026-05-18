export interface ApiResponseFormat<T = any> {
  success: boolean;
  message: string;
  data: T;
}

export const apiResponse = <T>(statusCode: number, data: T, message: string = 'Success') => {
  return {
    statusCode,
    response: {
      success: true,
      message,
      data,
    },
  };
};
