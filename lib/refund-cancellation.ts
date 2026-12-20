export const refundPolicyPath = "/refund-cancellation";

export const refundPolicyLastUpdated =
  process.env.SERIO_REFUND_POLICY_LAST_UPDATED?.trim() || "20 December 2026";

export const refundPolicyApproved = process.env.SERIO_REFUND_POLICY_APPROVED === "true";

export const refundPolicyVisible =
  refundPolicyApproved || process.env.NODE_ENV === "development";
