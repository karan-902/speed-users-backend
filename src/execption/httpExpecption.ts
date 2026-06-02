export class HttpExecption {
  constructor(
    public statusCode: number,
    public message: string,
    public type: string,
    public stack: string,
  ) {}
}
