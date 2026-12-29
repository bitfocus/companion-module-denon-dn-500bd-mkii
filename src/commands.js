// Protocol: DN-500BD MKII Serial Command Protocol Guide v1.1. The option ids are the commands.

const TRACK_NOTE =
	'"Track" is a chapter during DVD or BD playback. "Group" is a title during DVD or BD playback, and a folder for USB and other media.'

export const NUMBERED_COMMANDS = ['Tr', 'PCGp']

const numbered = (command, label) => ({
	type: 'number',
	id: 'sel_val',
	label,
	default: 1,
	min: 1,
	max: 2000,
	isVisibleExpression: `$(options:sel_cmd) == '${command}'`,
})

/** Actions that send one of a list of commands. `preset` is the section their presets are in. */
export const CHOICE_ACTIONS = {
	power: {
		name: 'Power',
		preset: 'System',
		choices: { PW00: 'Power On', PW01: 'Power Off' },
	},
	disc_drive: {
		name: 'Disc Drive',
		preset: 'System',
		choices: { PCDTRYOP: 'Eject Disc', PCDTRYCL: 'Close Tray' },
	},
	track_playback: {
		name: 'Track Playback',
		preset: 'Track/Title',
		description: TRACK_NOTE,
		choices: { 2353: 'Play', 2348: 'Pause', 2354: 'Stop', mt00: 'Turn Mute On', mt01: 'Turn Mute Off' },
	},
	track_selection: {
		name: 'Track Selection',
		preset: 'Track/Title',
		description: TRACK_NOTE,
		choices: { 2333: 'Restart/Previous Track', 2332: 'Next Track', Tr: 'Select Track' },
		extra: numbered('Tr', 'Track Number'),
	},
	title_selection: {
		name: 'Group/Title Selection',
		preset: 'Track/Title',
		description: TRACK_NOTE,
		choices: { PCGPPV: 'Restart/Previous Title', PCGPNX: 'Next Title', PCGp: 'Select Title' },
		extra: numbered('PCGp', 'Title Number'),
	},
	track_searching: {
		name: 'Track Searching',
		preset: 'Track/Title',
		description: TRACK_NOTE,
		choices: { PCSLSR: 'Rewind', PCSLSFf: 'Fast Forward' },
	},
	ir_lock: {
		name: 'IR Lock/Unlock',
		preset: 'System',
		choices: { PCIRLK00: 'IR Lock', PCIRLK01: 'IR Unlock' },
	},
	panel_lock: {
		name: 'Panel Lock/Unlock',
		preset: 'System',
		choices: { '23KL': 'Panel Lock', '23KU': 'Panel Unlock' },
	},
	time_display: {
		name: 'Time Display',
		preset: 'System',
		choices: {
			PCTMDEL: 'Display Track Elapsed',
			PCTMDRM: 'Display Track Remaining',
			PCTMDTL: 'Display Total Elapsed',
			PCTMDTR: 'Display Total Remaining',
		},
	},
	repeat: {
		name: 'Repeat',
		preset: 'Repeat',
		choices: { PCRPAF: 'Set A for A-B Repeat', PCRPBF: 'Set B and Start A-B Repeat', PCEXRP: 'Exit A-B Repeat' },
	},
	program_mode: {
		name: 'Program Mode',
		preset: 'Program Mode',
		choices: { PCPMP00: 'Program Mode On', PCPMP01: 'Program Mode Off' },
	},
	hide_osd: {
		name: 'Hide OSD',
		preset: 'OSD',
		choices: { DVHOSD00: 'Hide OSD', DVHOSD01: 'Show OSD' },
	},
	dvd_menu: {
		name: 'BD/DVD Disc Menu',
		preset: 'DVD Menu',
		choices: { PCSU: 'Setup Menu', DVTP: 'Top Menu', DVOP: 'Option Menu', DVPU: 'Pop Up Menu', PCRTN: 'Return' },
	},
	audio_dialog: {
		name: 'Audio Dialog',
		preset: 'Audio Dialog',
		choices: { 'DVADLG+': 'Primary Dialog', 'DVADLG-': 'Secondary Dialog' },
	},
	cursor: {
		name: 'Cursor',
		preset: 'Cursor',
		choices: { PCCUSR1: 'Cursor Left', PCCUSR2: 'Cursor Right', PCCUSR3: 'Cursor Up', PCCUSR4: 'Cursor Down' },
	},
	video_resolution: {
		name: 'Video Resolution',
		preset: 'Video Resolution',
		choices: { DVVR1: 'Auto', DVVR2: '480/576i', DVVR3: '480/576p', DVVR4: '720p', DVVR5: '1080i', DVVR6: '1080p' },
	},
	functions_color: {
		name: 'Functions/Color',
		preset: 'Functions/Color',
		choices: {
			DVFCLR1: 'Red Function',
			DVFCLR2: 'Green Function',
			DVFCLR3: 'Blue Function',
			DVFCLR4: 'Yellow Function',
		},
	},
	search_speed: {
		name: 'Search',
		preset: 'Search',
		choices: { PCSLSFf: 'Fast Search', PCSLSFs: 'Slow Search' },
	},
	dvd_auto: {
		name: 'DVD/CD Auto Play',
		preset: 'DVD/CD Auto Play',
		choices: { PCAP00: 'Auto Play On', PCAP01: 'Auto Play Off' },
	},
	auto_resume: {
		name: 'Auto Resume',
		preset: 'Auto Resume',
		choices: { PCAR00: 'Enable Auto Resume', PCAR01: 'Disable Auto Resume' },
	},
}

/** Actions that send one command */
export const SIMPLE_ACTIONS = {
	subtitles: { name: 'Subtitles Toggle', command: 'DVSBTL1' },
	angle: { name: 'Adjust Video Angle', text: 'Video Angle', command: 'DVANGL+' },
	enter: { name: 'Enter/Activate Menu', text: 'Enter', command: 'PCENTR' },
	display_info: { name: 'Display Bit Rate/Media Info', text: 'Info', command: 'DVDSIF' },
	pip_mode: { name: 'PIP Modes', command: 'DVMO' },
	home_menu: { name: 'Home Menu', command: 'PCHM' },
}

export const RANDOM_TYPES = { S: 'Shuffle', R: 'Random' }
export const RANDOM_MODES = { OF: 'Off', SI: 'Sub Item', IT: 'Item', AL: 'All' }
