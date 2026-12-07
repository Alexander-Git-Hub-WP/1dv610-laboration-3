export class TextController {
  #view
  #validator
  #statistics

  constructor(view, validator, statistics) {
    this.#view = view
    this.#validator = validator
    this.#statistics = statistics
  }

  init() {
    this.#view.bindAnalyze(() => this.#handleAnalyze())
    this.#view.bindReset(() => this.#handleReset())
  }

  #handleAnalyze() {
    const text = this.#view.getText()
    const validationResult = this.#validator.validate(text)

    if (!validationResult.success) {
      this.#view.renderErrors(validationResult.errors)
      return
    }

    const statistics = this.#statistics.analyze(text)
    this.#view.renderStatistics(statistics)
  }

  #handleReset() {
    this.#view.clearText()
    this.#view.renderResetMessage()
  }
}