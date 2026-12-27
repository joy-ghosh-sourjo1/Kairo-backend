interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
export class ApiResponseBuilder {
  static success<T>(data: T, message: string = "Request Successful", statusCode: number = 200) {
    return {
      statusCode,
      body: {
        success: true,
        message,
        data,
      } satisfies ApiResponse<T>,
    };
  }
}
