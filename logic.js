function createClinic({ limit = 20, tokens = [] } = {}) {
  const clinicTokens = tokens.map(token => ({ ...token }));
  let nextToken = clinicTokens.reduce(
    (highest, token) => Math.max(highest, token.token),
    0
  ) + 1;

  function book({ name, phone } = {}) {
    if (typeof name !== "string" || !name.trim()) {
      return { ok: false, error: "Name is required." };
    }
    if (typeof phone !== "string" || !phone.trim()) {
      return { ok: false, error: "Phone number is required." };
    }
    if (
      clinicTokens.some(
        token => token.phone === phone && token.status === "waiting"
      )
    ) {
      return { ok: false, error: "This phone number already has a waiting token." };
    }
    const activePatients = clinicTokens.filter(
      token => token.status === "waiting" || token.status === "called"
    ).length;
    if (activePatients >= limit) {
      return { ok: false, error: "The daily patient limit has been reached." };
    }

    const token = nextToken++;
    clinicTokens.push({ token, name, phone, status: "waiting" });
    return { ok: true, token };
  }

  function getTokens() {
    return clinicTokens.map(token => ({ ...token }));
  }

  function cancel(token) {
    const found = clinicTokens.find(item => item.token === token);
    if (!found) {
      return { ok: false, error: "Token not found." };
    }
    if (found.status !== "waiting") {
      return { ok: false, error: "Only waiting tokens can be cancelled." };
    }

    found.status = "cancelled";
    return { ok: true };
  }

  function callNext() {
    const next = clinicTokens
      .filter(token => token.status === "waiting")
      .sort((a, b) => a.token - b.token)[0];
    if (!next) {
      return { ok: false, error: "No patients are waiting." };
    }

    next.status = "called";
    return { ok: true, token: next.token };
  }

  return { book, cancel, callNext, getTokens };
}
