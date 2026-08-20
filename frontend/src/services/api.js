const API_BASE = "http://localhost:8000/api";

export async function fetchJson(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.detail || `Request failed with status ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`API call ${endpoint} error:`, err.message);
    throw err;
  }
}

// 1. Launchpad APIs
export const calculateRunway = (payload) => fetchJson("/launchpad/runway-calculate", {
  method: "POST",
  body: JSON.stringify(payload),
});

export const getMVPCostBreakdown = (stackType = "low_code_ai") =>
  fetchJson(`/launchpad/mvp-cost-breakdown?stack_type=${stackType}`);

export const calculateIncomeAccelerator = (payload) => fetchJson("/launchpad/income-accelerator", {
  method: "POST",
  body: JSON.stringify(payload),
});

// 2. Scaling Engine APIs
export const simulateONDC = (payload) => fetchJson("/scaling/ondc-simulate", {
  method: "POST",
  body: JSON.stringify(payload),
});

export const matchGeMTenders = (payload) => fetchJson("/scaling/gem-tender-match", {
  method: "POST",
  body: JSON.stringify(payload),
});

export const calculateIndiaAISubsidy = (payload) => fetchJson("/scaling/india-ai-subsidy", {
  method: "POST",
  body: JSON.stringify(payload),
});

export const draftSISFSGrant = (payload) => fetchJson("/scaling/sisfs-grant-draft", {
  method: "POST",
  body: JSON.stringify(payload),
});

// 3. Shark Tank APIs
export const getSharks = () => fetchJson("/shark-tank/sharks");

export const submitSharkPitch = (payload) => fetchJson("/shark-tank/pitch", {
  method: "POST",
  body: JSON.stringify(payload),
});

export const getPitchHistory = () => fetchJson("/shark-tank/history");

// 4. VentureBot APIs
export const chatVentureBot = (payload) => fetchJson("/venturebot/chat", {
  method: "POST",
  body: JSON.stringify(payload),
});

// 5. Inner Circle APIs
export const getMentors = () => fetchJson("/inner-circle/mentors");

export const bookVirtualCoffee = (payload) => fetchJson("/inner-circle/book-coffee", {
  method: "POST",
  body: JSON.stringify(payload),
});

export const generateBlueprint = (payload) => fetchJson("/inner-circle/generate-blueprint", {
  method: "POST",
  body: JSON.stringify(payload),
});

// Founder Profile
export const getProfile = () => fetchJson("/profile");
export const updateProfile = (payload) => fetchJson("/profile", {
  method: "POST",
  body: JSON.stringify(payload),
});
