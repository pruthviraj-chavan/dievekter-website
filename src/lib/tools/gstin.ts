export const GST_STATES: Record<string, string> = {
  "01": "Jammu & Kashmir",
  "02": "Himachal Pradesh",
  "03": "Punjab",
  "04": "Chandigarh",
  "05": "Uttarakhand",
  "06": "Haryana",
  "07": "Delhi",
  "08": "Rajasthan",
  "09": "Uttar Pradesh",
  "10": "Bihar",
  "11": "Sikkim",
  "12": "Arunachal Pradesh",
  "13": "Nagaland",
  "14": "Manipur",
  "15": "Mizoram",
  "16": "Tripura",
  "17": "Meghalaya",
  "18": "Assam",
  "19": "West Bengal",
  "20": "Jharkhand",
  "21": "Odisha",
  "22": "Chhattisgarh",
  "23": "Madhya Pradesh",
  "24": "Gujarat",
  "26": "Dadra & Nagar Haveli and Daman & Diu",
  "27": "Maharashtra",
  "29": "Karnataka",
  "30": "Goa",
  "31": "Lakshadweep",
  "32": "Kerala",
  "33": "Tamil Nadu",
  "34": "Puducherry",
  "35": "Andaman & Nicobar Islands",
  "36": "Telangana",
  "37": "Andhra Pradesh",
  "38": "Ladakh",
  "97": "Other Territory",
};

/** The fourth character of a PAN says what kind of taxpayer holds it. */
const PAN_HOLDER_TYPES: Record<string, string> = {
  A: "Association of Persons (AOP)",
  B: "Body of Individuals (BOI)",
  C: "Company",
  F: "Firm or LLP",
  G: "Government",
  H: "Hindu Undivided Family (HUF)",
  J: "Artificial Juridical Person",
  L: "Local Authority",
  P: "Individual (including proprietorships)",
  T: "Trust",
};

const CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function gstinCheckDigit(first14: string): string {
  let sum = 0;
  for (let i = 0; i < 14; i += 1) {
    const product = CHARSET.indexOf(first14[i]) * (i % 2 === 0 ? 1 : 2);
    sum += Math.floor(product / 36) + (product % 36);
  }
  return CHARSET[(36 - (sum % 36)) % 36];
}

export interface GstinResult {
  valid: boolean;
  error?: string;
  stateCode?: string;
  state?: string;
  pan?: string;
  holderType?: string;
  registrationNumber?: string;
  checkDigit?: string;
}

export function validateGstin(input: string): GstinResult {
  const gstin = input.replace(/\s+/g, "").toUpperCase();
  if (gstin.length !== 15) {
    return { valid: false, error: `A GSTIN has 15 characters. This one has ${gstin.length}.` };
  }
  if (!/^\d{2}/.test(gstin) || !GST_STATES[gstin.slice(0, 2)]) {
    return {
      valid: false,
      error: `The first two characters must be a state code. "${gstin.slice(0, 2)}" is not one.`,
    };
  }
  if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(gstin.slice(2, 12))) {
    return {
      valid: false,
      error: "Characters 3 to 12 must be a PAN: five letters, four digits, then one letter.",
    };
  }
  if (!/^[1-9A-Z]$/.test(gstin[12])) {
    return { valid: false, error: "Character 13 must be 1 to 9 or a letter." };
  }
  if (gstin[13] !== "Z") {
    return { valid: false, error: "Character 14 is Z in a regular taxpayer's GSTIN." };
  }
  const expected = gstinCheckDigit(gstin.slice(0, 14));
  if (gstin[14] !== expected) {
    return {
      valid: false,
      error:
        "The last character does not match the rest of the number, so at least one character is probably mistyped.",
    };
  }
  return {
    valid: true,
    stateCode: gstin.slice(0, 2),
    state: GST_STATES[gstin.slice(0, 2)],
    pan: gstin.slice(2, 12),
    holderType: PAN_HOLDER_TYPES[gstin[5]] || "Other",
    registrationNumber: gstin[12],
    checkDigit: gstin[14],
  };
}
