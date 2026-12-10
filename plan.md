# plan.md: HOW we will build it

## Files
(What does each file do?)
- `index.html`: the clinic page and normal script tags for the JavaScript files.
- `logic.js`: clinic token rules only; it does not read or change the page or localStorage.
- `ui.js`: page button behavior and saving/loading data with localStorage.
- `tests.html`, `tests.js`, and `test-tool.js`: run and display the rule tests; the supplied tests must not be changed.

## Data
(What do we save, and what does it look like?)
- A token is `{ token, name, phone, status }`, where status is `waiting`, `called`, or `cancelled`.
- `phone` is saved in canonical form as `+92` followed by the user's 10 local digits. The UI displays `+92` as a fixed prefix and accepts only those 10 digits.
- The clinic logic accepts saved token data when it is created. The page saves and loads the token list as JSON in localStorage.

## Functions
(Which function follows which rule?)
- `createClinic({ limit, tokens })` creates the clinic logic, using a default limit of 20 and optional saved tokens.
- `book({ name, phone })` follows R1 by refusing missing details and assigning sequential token numbers.
- `book`, `cancel`, `callNext`, and `getTokens` implement R2-R5 as appropriate.
- The UI displays clear refusal messages for R6; the logic must leave data unchanged for refused actions.
- `ui.js` restores saved data for R7.
- The phone input in `index.html` and its handling in `ui.js` enforce R8 before booking, then pass the full `+92` phone number to `logic.js`. Keep the existing logic API and supplied T1-T8 test inputs unchanged.

## How we will test
- Open `tests.html` to run the supplied T1-T8 checks and any additional tests.
- For Task 1, check valid first and second bookings get tokens 1 and 2, and missing-name or missing-phone bookings are refused without consuming a token.
- For R8, check in the page that 10 digits are accepted and saved/displayed with `+92`, while letters, punctuation, and fewer or more than 10 digits are refused without consuming a token. Do not change the supplied T1-T8 checks.
