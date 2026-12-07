export class TextView {
  #textInput
  #analyzeButton
  #resetButton
  #result

  constructor() {
    this.#textInput = document.querySelector('#text-input')
    this.#analyzeButton = document.querySelector('#analyze-button')
    this.#resetButton = document.querySelector('#reset-button')
    this.#result = document.querySelector('#result')
  }

  getText() {
    return this.#textInput.value
  }

  clearText() {
    this.#textInput.value = ''
  }

  bindAnalyze(onAnalyze) {
    this.#analyzeButton.addEventListener('click', onAnalyze)
  }

  bindReset(onReset) {
    this.#resetButton.addEventListener('click', onReset)
  }

  renderErrors(validationErrors) {
    const errorMessage = validationErrors.map((validationError) => validationError.errorMessage)
    this.#renderRows(errorMessage)
  }

  renderStatistics(statisticsRows) {
    this.#renderRows(statisticsRows)
  }

  renderResetMessage() {
    this.#renderRows(['Här visas resultatet:'])
  }

  #renderRows(rows) {
    this.#result.replaceChildren()

    for (const row of rows) {
      const paragraph = document.createElement('p')
      paragraph.textContent = row
      this.#result.append(paragraph)
    }
  }
}