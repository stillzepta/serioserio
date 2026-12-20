export const privacyPolicyPath = "/privacy-policy";

// Set at build time after the company approves the final policy copy.
export const privacyPolicyApproved = process.env.SERIO_PRIVACY_POLICY_APPROVED === "true";
export const privacyPolicyVisible = privacyPolicyApproved || process.env.NODE_ENV === "development";
