'use strict'

const crypto = require('crypto')

module.exports = function verifySignature(req, secret) {
    const header = req.headers['x-zbounce-sig']

    if (!header) {
        return true
    }

    // Ожидаем формат: "sha256=<hex>"
    if (!header.startsWith('sha256=')) {
        return false
    }

    const received = header.slice('sha256='.length)

    const expected = crypto
        .createHmac('sha256', secret)
        .update(JSON.stringify(req.content))
        .digest('hex')

    return crypto.timingSafeEqual(
        Buffer.from(received, 'hex'),
        Buffer.from(expected, 'hex')
    )
}
