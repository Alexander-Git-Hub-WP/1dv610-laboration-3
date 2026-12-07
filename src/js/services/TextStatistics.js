import { TextAnalyzer } from '../../../modules/text-analyzer/TextAnalyzer.js'

export class TextStatistics {
  analyze(text) {
    const analyzer = new TextAnalyzer(text)

    return [
      'Ord: ' + analyzer.getWordCount(),
      'Meningar: ' + analyzer.getSentenceCount(),
      'Tecken: ' + analyzer.getCharacterCount(),
      'Tecken utan blanksteg: ' + analyzer.getCharacterCountWithoutWhitespace(),
      'Bokstäver: ' + analyzer.getLetterCount(),
      'Siffror: ' + analyzer.getNumberCount(),
      'Genomsnittlig ordlängd: ' + analyzer.getAverageWordLength(),
      'Ord per mening: ' + analyzer.getAverageWordsPerSentence(),
      'Längsta ord: ' + this.#formatWordsOrFallback(analyzer.getLongestWords()),
      'Kortaste ord: ' + this.#formatWordsOrFallback(analyzer.getShortestWords()),
      'Vanligaste ord: ' + this.#formatWordsOrFallback(analyzer.getMostCommonWords())
    ]
  }
  #formatWordsOrFallback(words) {
    return words.join(', ') || 'Inga ord'
  }
}