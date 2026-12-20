// A single-file educational interpretation of RFC 13, not a wire decoder.
export function parseLengths(text) {
  if (typeof text !== 'string') throw new TypeError('Enter text lengths.');
  if (text.length > 10000) throw new RangeError('Use at most 10,000 input characters.');
  if (!text.trim()) return [];
  const tokens = text.trim().split(/[\s,]+/);
  if (tokens.length > 128) throw new RangeError('Use at most 128 message lengths.');
  return tokens.map((token, index) => {
    if (!/^\d+$/.test(token) || Number(token) > 1000000000) {
      throw new RangeError('Message ' + (index + 1) + ': use a whole text length from 0 to 1,000,000,000 bits.');
    }
    return Number(token);
  });
}

export function inspectSequence(lengths, connectionClosed = false) {
  if (!Array.isArray(lengths) || lengths.length > 128 || lengths.some(n => !Number.isInteger(n) || n < 0 || n > 1000000000)) {
    throw new RangeError('Use up to 128 whole text lengths from 0 to 1,000,000,000 bits.');
  }
  if (typeof connectionClosed !== 'boolean') throw new TypeError('Connection closed must be true or false.');
  let eofIndex = null, acceptedBits = 0;
  const rows = lengths.map((bits, index) => {
    let outcome;
    if (eofIndex !== null) outcome = 'After EOF: excluded from this file; review separately';
    else if (bits === 0) { eofIndex = index; outcome = 'EOF: closes the modeled file'; }
    else { acceptedBits += bits; outcome = 'File text accepted'; }
    return { message: index + 1, bits, outcome };
  });
  const trailing = eofIndex === null ? 0 : lengths.length - eofIndex - 1;
  let status = eofIndex === null
    ? connectionClosed ? 'Connection closed without EOF: completion is not established by this proposal.' : 'Waiting for EOF: the file is not yet marked complete.'
    : acceptedBits === 0 ? 'Empty file completed by an explicit EOF.' : 'File completed by an explicit EOF.';
  if (trailing) status += ' ' + trailing + ' later message(s) need separate review.';
  return { rows, acceptedBits, eofIndex, trailing, complete: eofIndex !== null, status };
}
