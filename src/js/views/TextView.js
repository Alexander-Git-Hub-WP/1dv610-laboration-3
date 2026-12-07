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
    const errorMessage = validationErrors.map((err) => err.errorMessage).join(' ')
    this.#renderRows([errorMessage])
  }

  renderStatistics(rows) {
    this.#renderRows(rows)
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