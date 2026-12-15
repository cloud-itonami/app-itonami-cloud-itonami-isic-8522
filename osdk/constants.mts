export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8522" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-852-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.technicalvocationalsecondaryeducation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8522" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 8522 Vocational Education Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for technical and vocational secondary education actors covering student intake, jurisdiction assessment, academic-integrity screening, workplace-safety-training screening, certification fina" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/technical-vocational-secondary-education-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudentIntakeRecord": "entityId",
  "JurisdictionAssessment": "entityId",
  "AcademicIntegrityScreening": "entityId",
  "WorkplaceSafetyTrainingRecord": "entityId",
  "CertificationFinalization": "entityId",
  "GraduationFinalization": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-student-intake": {
    "objectType": "StudentIntakeRecord",
    "primaryKey": "entityId"
  },
  "conduct-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "perform-integrity-screening": {
    "objectType": "AcademicIntegrityScreening",
    "primaryKey": "entityId"
  },
  "record-safety-training-completion": {
    "objectType": "WorkplaceSafetyTrainingRecord",
    "primaryKey": "entityId"
  },
  "finalize-certification": {
    "objectType": "CertificationFinalization",
    "primaryKey": "entityId"
  },
  "finalize-graduation": {
    "objectType": "GraduationFinalization",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
