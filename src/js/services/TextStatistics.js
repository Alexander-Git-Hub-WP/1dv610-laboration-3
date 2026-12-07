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
      'Längsta ord: ' + (analyzer.getLongestWords().join(', ') || 'Inga ord'),
      'Kortaste ord: ' + (analyzer.getShortestWords().join(', ') || 'Inga ord'),
      'Vanligaste ord: ' + (analyzer.getMostCommonWords().join(', ') || 'Inga ord'),
    ]
  }
}