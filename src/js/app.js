import { TextValidator } from './services/TextValidator.js'
import { TextStatistics } from './services/TextStatistics.js'
import { TextView } from './views/TextView.js'
import { TextController } from './controllers/TextController.js'

const view = new TextView()
const validator = new TextValidator()
const statistics = new TextStatistics()

const controller = new TextController(view, validator, statistics)

controller.init()