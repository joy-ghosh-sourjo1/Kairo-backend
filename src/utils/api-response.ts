interface ApiResponse<T> {
  success: boolean;
  messge: string;
  data: T;
}
export class ApiResponseBuilder {
  static success<T>(data: T, messge: string = "Request Successful", statusCode: number = 200) {
    return {
      statusCode,
      body: {
        success: true,
        messge,
        data,
      } satisfies ApiResponse<T>,
    };
  }
}
