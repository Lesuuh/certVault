export type Certificate = {
  id: string;
  code: string;
  /** 1. e.g. HSE Compliance Certificate */
  certificateType: string;
  /** 2. e.g. HSE23696-26 */
  certificateNo: string;
  /** 3. Issue date (ISO yyyy-mm-dd) */
  issuedAt: string;
  /** 4. Contractor / Beneficiary */
  contractorBeneficiary: string;
  /** Body text name — mirrors field 4 (certificate wording) */
  bodyTextName: string;
  /** Narrative body copy for the certificate */
  bodyText: string;
  /** 5. Project / Programme */
  projectProgramme: string;
  /** 6. Value (display as entered, e.g. currency) */
  projectProgrammeValue: string;
  status: "valid" | "revoked";
  scanCount: number;
  lastScannedAt?: string;
};

export type CreateCertificateInput = Pick<
  Certificate,
  | "certificateType"
  | "certificateNo"
  | "issuedAt"
  | "contractorBeneficiary"
  | "bodyTextName"
  | "bodyText"
  | "projectProgramme"
  | "projectProgrammeValue"
>;
