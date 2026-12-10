# spec.md: WHAT we are building

## Goal
Give clinic staff a simple way to manage patient turns so patients can wait for their token instead of arguing at the desk.

## Features
- Book a token with a patient's name and phone number.
- Cancel a token.
- Call the next patient.
- Show all tokens and whether they are waiting, called, or cancelled.

## Rules
(Use the same numbers as client-brief.md.)
- R1: A booking needs a name and a phone number. Tokens start at 1 and go up by 1.
- R2: One phone number cannot have two waiting tokens. After being called or cancelled, the patient can book again.
- R3: The daily limit is 20 patients. Cancelled tokens do not count. Called patients do count.
- R4: Only a waiting token can be cancelled. A cancelled number is never used again.
- R5: “Call next” picks the lowest waiting token and marks it called.
- R6: If something is refused, or nobody is waiting, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.

## Edge cases
- A booking without a non-empty name or phone number is refused without changing the token list or the next token number.
- Duplicate waiting phone numbers, a full daily queue, and attempts to cancel a token that is not waiting are refused without changing data.
- Calling next when nobody is waiting is refused without changing data.
- Cancelled token numbers remain in the history and are not reused.

## Not included
- Login, SMS, and automatic new-day handling. This version is for one day only.

## Change log
- Version 1: documented the client brief and Task 1 scope.
