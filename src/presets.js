import { combineRgb } from '@companion-module/base'
import { CHOICE_ACTIONS, RANDOM_MODES, RANDOM_TYPES, SIMPLE_ACTIONS } from './commands.js'

export function getPresets() {
	const presets = {}
	const sections = new Map()
	const add = (section, id, name, actionId, options = {}, text = name, size = 18) => {
		if (!sections.has(section)) sections.set(section, [])
		sections.get(section).push(id)
		presets[id] = {
			type: 'simple',
			name,
			style: { text, size, color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
			steps: [{ down: [{ actionId, options }], up: [] }],
			feedbacks: [],
		}
	}

	for (const [actionId, { preset, choices, extra }] of Object.entries(CHOICE_ACTIONS))
		for (const [command, name] of Object.entries(choices))
			add(preset, `${actionId}_${command}`, name, actionId, { sel_cmd: command, ...(extra && { sel_val: 1 }) })
	for (const [type, typeName] of Object.entries(RANDOM_TYPES))
		for (const [mode, modeName] of Object.entries(RANDOM_MODES))
			add('Program Mode', `random_mode_${type}${mode}`, `${typeName} ${modeName}`, 'random_mode', {
				sel_cmd: type,
				sel_val: mode,
			})
	for (let number = 0; number <= 9; number++)
		add('Buttons', `number_${number}`, `Number ${number}`, 'number_buttons', { sel_val: number }, `${number}`, 44)
	for (const [actionId, { name, text }] of Object.entries(SIMPLE_ACTIONS))
		add('Buttons', actionId, name, actionId, {}, text)

	const structure = [...sections].map(([name, definitions]) => ({
		id: name.toLowerCase().replace(/\W+/g, '_'),
		name,
		definitions,
	}))
	return { structure, presets }
}
