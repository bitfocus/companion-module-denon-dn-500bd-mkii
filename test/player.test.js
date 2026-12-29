import assert from 'node:assert/strict'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { Player } from '../src/player.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('waits for each answer before sending the next command', async (t) => {
	const server = net.createServer().listen(0, '127.0.0.1')
	await once(server, 'listening')
	const connected = Promise.withResolvers()
	const logs = []
	const player = new Player(
		{ host: '127.0.0.1', port: server.address().port },
		{
			onStatus: (status) => status === 'ok' && connected.resolve(),
			onLog: (level, message) => level === 'warn' && logs.push(message),
		},
	)
	t.after(() => {
		player.destroy()
		server.close()
	})
	const [socket] = await once(server, 'connection')
	await connected.promise
	const received = async () => (await once(socket, 'data')).toString()
	player.send('2353')
	player.send('2348')
	assert.equal(await received(), '@02353\r')
	socket.write('\x15')
	assert.equal(await received(), '@02348\r')
	assert.deepEqual(logs, ['The player refused 2353'])
})

test('saved buttons get the right commands', () => {
	const action = (actionId, command, rest = {}) => ({
		actionId,
		options: { ...(command && { sel_cmd: { isExpression: false, value: command } }), ...rest },
	})
	const upgrade = (item) =>
		UpgradeScripts[0]({ currentConfig: {} }, { config: null, actions: [item] }).updatedActions[0]
	assert.deepEqual(upgrade(action('dvd_menu', 'DVPO')), action('dvd_menu', 'DVOP'))
	assert.deepEqual(upgrade(action('search_speed', 's')), action('search_speed', 'PCSLSFs'))
	assert.deepEqual(upgrade(action('track_searching', 'PCDTRYCL')), action('disc_drive', 'PCDTRYCL'))
	assert.deepEqual(upgrade(action('disc_tray')), action('disc_drive', 'PCDTRYOP'))
	assert.equal(upgrade(action('Random_mode', 'S')).actionId, 'random_mode')
	assert.equal(upgrade(action('power', 'PW00')), undefined)
})
