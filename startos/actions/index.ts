import { sdk } from '../sdk.js'
import { showThumbprints } from './showThumbprints.js'

export const actions = sdk.Actions.of().addAction(showThumbprints)
