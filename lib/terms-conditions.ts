export const termsConditionsPath = "/terms-conditions";

const lastUpdated = process.env.SERIO_TERMS_LAST_UPDATED?.trim();
const legalEntityName = process.env.SERIO_LEGAL_ENTITY_NAME?.trim();
const businessAddress = process.env.SERIO_BUSINESS_ADDRESS?.trim();

export const termsPublicationDetails = {
  lastUpdated,
  legalEntityName,
  businessAddress,
};

export const termsConditionsApproved =
  process.env.SERIO_TERMS_CONDITIONS_APPROVED === "true" &&
  Boolean(lastUpdated && legalEntityName && businessAddress);

export const termsConditionsVisible =
  termsConditionsApproved || process.env.NODE_ENV === "development";
