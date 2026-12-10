# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [x] Task 1 (R1): Implement booking validation and sequential token assignment in `logic.js`. Check: valid bookings receive tokens 1, then 2; missing name or phone is refused without consuming a token.
- [x] Task 2 (R2): Refuse a second waiting token for the same phone number while allowing a new booking after the existing token is called or cancelled. Check: duplicate waiting bookings are refused, then can be booked again once no longer waiting.
- [x] Task 3 (R3): Enforce the daily patient limit, excluding cancelled tokens and including called tokens. Check: a full queue refuses another booking, and cancelling a token frees capacity without reusing its number.
- [x] Task 4 (R4): Allow cancellation only for waiting tokens and never reuse a cancelled number. Check: a waiting token is cancelled; called, cancelled, and unknown tokens are refused.
- [x] Task 5 (R5): Call the lowest-numbered waiting token. Check: with an earlier token cancelled, the next waiting token is called.
- [x] Task 6 (R6): Show clear messages for refused actions and for no patients waiting, without changing token data. Check: each refusal includes a clear message and leaves the token list unchanged.
- [x] Task 7 (R7): Save and restore clinic data using localStorage. Check: after refresh, token details and statuses remain available.
- [ ] Task 8 (R8): Update the phone-entry UI to show a fixed `+92` prefix, accept exactly 10 digits, and save the complete number with the prefix. Check: alphabetic, punctuated, too-short, and too-long entries are refused without consuming a token; a valid 10-digit entry is saved and displayed as `+92` followed by those digits.
