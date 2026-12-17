export default class AppError extends Error {
  constructor(code, fields = {}) {
    super(code)
    this.name = 'AppError'
    this.code = code
    this.fields = fields
  }
}
