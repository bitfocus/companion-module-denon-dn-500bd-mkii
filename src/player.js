import { InstanceStatus, TCPHelper } from '@companion-module/base'

const ANSWER_TIMEOUT = 500
const POWER_ON = 'PW00'
const POWER_ON_DELAY = 1000

const ACK = 0x06
const NACK = 0x15

export class Player {
	#tcp
	#events
	#queue = []
	#current
	#timer

	/**
	 * @param {{ host: string, port: number }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, port }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the player')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, port)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => {
			this.#reset()
			events.onStatus(InstanceStatus.ConnectionFailure, err.message)
		})
		this.#tcp.on('end', () => this.#reset())
		this.#tcp.on('connect', () => this.#reset())
		this.#tcp.on('data', (data) => this.#receive(data))
	}

	destroy() {
		this.#reset()
		this.#tcp?.destroy()
	}

	/** The player is busy until it has answered, so commands are sent one at a time */
	send(command) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', `Not connected, so this was not sent: ${command}`)
			return
		}
		this.#queue.push(command)
		this.#sendNext()
	}

	#sendNext() {
		if (this.#current || !this.#queue.length) return
		this.#current = this.#queue.shift()
		// The player needs a second after it is turned on, even though it answers before that
		this.#timer = setTimeout(() => this.#done(), this.#current === POWER_ON ? POWER_ON_DELAY : ANSWER_TIMEOUT)
		this.#events.onLog('debug', `Sending: ${this.#current}`)
		this.#tcp
			.sendAsync(`@0${this.#current}\r`)
			.catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}

	#receive(data) {
		for (const byte of data) {
			if (byte === NACK) this.#events.onLog('warn', `The player refused ${this.#current ?? 'a command'}`)
			if ((byte === ACK || byte === NACK) && this.#current !== POWER_ON) this.#done()
		}
	}

	#done() {
		clearTimeout(this.#timer)
		this.#current = undefined
		this.#sendNext()
	}

	#reset() {
		clearTimeout(this.#timer)
		this.#current = undefined
		this.#queue = []
	}
}
