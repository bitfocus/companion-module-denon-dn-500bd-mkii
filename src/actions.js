import { CHOICE_ACTIONS, NUMBERED_COMMANDS, RANDOM_MODES, RANDOM_TYPES, SIMPLE_ACTIONS } from './commands.js'

export function getActions(instance) {
	const send = (command) => instance.device?.send(command)
	const dropdown = (id, label, choices, first, rest = {}) => ({
		type: 'dropdown',
		id,
		label,
		default: first,
		choices: Object.entries(choices).map(([choice, name]) => ({ id: choice, label: name })),
		...rest,
	})

	const actions = {}
	for (const [id, { name, description, choices, extra }] of Object.entries(CHOICE_ACTIONS)) {
		// The keys of track_playback and track_selection are numbers, which JavaScript sorts
		const first = { track_playback: '2353', track_selection: '2333' }[id] ?? Object.keys(choices)[0]
		actions[id] = {
			name,
			description,
			options: [
				dropdown('sel_cmd', 'Option', choices, first, extra && { disableAutoExpression: true }),
				...(extra ? [extra] : []),
			],
			callback: ({ options: { sel_cmd: command, sel_val: number } }) =>
				send(NUMBERED_COMMANDS.includes(command) ? command + String(number).padStart(4, '0') : command),
		}
	}
	for (const [id, { name, command }] of Object.entries(SIMPLE_ACTIONS))
		actions[id] = { name, options: [], callback: () => send(command) }

	actions.number_buttons = {
		name: 'Number Buttons',
		options: [{ type: 'number', id: 'sel_val', label: 'Number', default: 1, min: 0, max: 9 }],
		callback: ({ options }) => send(`PCTKEY${options.sel_val}`),
	}
	actions.random_mode = {
		name: 'Random Mode',
		options: [dropdown('sel_cmd', 'Type', RANDOM_TYPES, 'S'), dropdown('sel_val', 'Mode', RANDOM_MODES, 'AL')],
		callback: ({ options }) => send(`PCPMR${options.sel_cmd}${options.sel_val}`),
	}
	return actions
}
