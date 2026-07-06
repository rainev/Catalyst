// A thrown error that carries an HTTP status. Services/controllers throw these;
// the central errorHandler reads `.status` to shape the response.
export class HttpError extends Error {
  status: number

  constructor(message: string, status = 500) {
    super(message)
    this.status = status
    this.name = 'HttpError'
  }
}
