# Security Specification - GlobalExchange

## Data Invariants
1. A conversion record must have a valid amount (positive number).
2. `fromCurrency` and `toCurrency` must be 3-character strings (ISO codes).
3. `timestamp` must be the server time.
4. `userId` must match the authenticated user or be 'anonymous'.

## The Dirty Dozen Payloads
1. **Identity Spoofing**: `userId` set to another user's ID.
2. **Infinite Amount**: `amount` set to `Infinity` or a very large number.
3. **Negative Amount**: `amount` set to `-100`.
4. **Invalid Currency**: `fromCurrency` set to `LONG_STRING_POISON`.
5. **State Injection**: Extra 'privileged' field in conversion.
6. **Future Timestamp**: `timestamp` set manually to a future date.
7. **Cross-Tenant Write**: Attempting to write into someone else's conversion log.
8. **Null Payload**: Sending an empty object.
9. **Type Mismatch**: `amount` as a string "1000".
10. **ID Poisoning**: Document ID with malicious characters.
11. **PII Leak**: Adding user email to a public path.
12. **Recursive Auth**: Deeply nested object to exhaust parser.

## Test Runner (Logic)
All above must return `PERMISSION_DENIED`.
