import { DEFAULT_PORT } from './config.js'

// Commands that version 1 had wrong
const FIXED_COMMANDS = {
	dvd_menu: { DVPO: 'DVOP' },
	search_speed: { f: 'PCSLSFf', s: 'PCSLSFs' },
	track_searching: { PCGPPV: 'PCSLSFf' },
}

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the port was text, some commands were wrong, and some actions could send commands of the disc drive
	(_context, { config, actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (typeof config?.port === 'string') {
			config.port = Number(config.port) || DEFAULT_PORT
			result.updatedConfig = config
		}
		for (const action of actions) {
			const command = action.options.sel_cmd
			const fixed = FIXED_COMMANDS[action.actionId]?.[command?.value]
			if (fixed) command.value = fixed
			else if (action.actionId === 'Random_mode') action.actionId = 'random_mode'
			else if (action.actionId === 'disc_tray') {
				action.actionId = 'disc_drive'
				action.options.sel_cmd ??= { isExpression: false, value: 'PCDTRYOP' }
			} else if (action.actionId === 'track_searching' && command?.value?.startsWith?.('PCDTRY'))
				action.actionId = 'disc_drive'
			else continue
			result.updatedActions.push(action)
		}
		return result
	},
]
