import Field from '../../../modules/form-validation/src/Field.js'
import Validation from '../../../modules/form-validation/src/Validation.js'
import { RequiredRule, MaxLengthRule } from '../../../modules/form-validation/src/Rule.js'

const FIELD_ID = 'text-field'

export class TextValidator {
  #validation

  constructor(maxLength = 500) {
    const textField = new Field(FIELD_ID)
    textField.addRule(new RequiredRule('Skriv in en text innan du analyserar.'))
    textField.addRule(new MaxLengthRule(maxLength, `Texten får innehålla högst ${maxLength} tecken.`))

    this.#validation = new Validation()
    this.#validation.addField(textField)
  }

  validate(text) {
    return this.#validation.validate({ [FIELD_ID]: text })
  }
}