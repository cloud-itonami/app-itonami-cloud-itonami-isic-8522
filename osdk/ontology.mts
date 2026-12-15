import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8522 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStudentIntakeRecord = defineObject({
  apiName: "StudentIntakeRecord",
  displayName: "Student Intake Record",
  pluralDisplayName: "Student Intake Records",
  description: "A record representing a student's enrollment application and intake data for a technical and vocational secondary education program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    studentName: str(),
    enrollmentDate: ts(),
    priorEducationLevel: str(),
    isEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "An assessment record evaluating whether a student's qualifications and background meet the regulatory requirements of a given jurisdiction for vocational education.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAcademicIntegrityScreening = defineObject({
  apiName: "AcademicIntegrityScreening",
  displayName: "Academic Integrity Screening",
  pluralDisplayName: "Academic Integrity Screenings",
  description: "A screening record that evaluates a student's academic history and conduct for integrity concerns before program continuation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningDate: ts(),
    integrityScore: dbl(),
    hasViolations: bool(),
    reviewerNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkplaceSafetyTrainingRecord = defineObject({
  apiName: "WorkplaceSafetyTrainingRecord",
  displayName: "Workplace Safety Training Record",
  pluralDisplayName: "Workplace Safety Training Records",
  description: "A record tracking completion and status of mandatory workplace-safety training for a student in a vocational program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trainingCompletedDate: ts(),
    trainingHours: int(),
    isCertified: bool(),
    trainingProvider: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationFinalization = defineObject({
  apiName: "CertificationFinalization",
  displayName: "Certification Finalization",
  pluralDisplayName: "Certification Finalizations",
  description: "A record representing the finalization of a vocational certification for a student, confirming all requirements have been met.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificationCode: str(),
    finalizationDate: ts(),
    cumulativeGpa: dbl(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraduationFinalization = defineObject({
  apiName: "GraduationFinalization",
  displayName: "Graduation Finalization",
  pluralDisplayName: "Graduation Finalizations",
  description: "A record representing the final administrative step of a student's graduation from a technical and vocational secondary education program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graduationDate: ts(),
    diplomaNumber: str(),
    isGraduated: bool(),
    transcriptVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasJurisdictionAssessment = defineLink({
  apiName: "hasJurisdictionAssessment",
  one: {
    object: objStudentIntakeRecord,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "studentIntakeRecord",
      displayName: "studentIntakeRecord",
      pluralDisplayName: "studentIntakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasAcademicIntegrityScreening = defineLink({
  apiName: "hasAcademicIntegrityScreening",
  one: {
    object: objStudentIntakeRecord,
    metadata: {
      apiName: "academicIntegrityScreenings",
      displayName: "academicIntegrityScreenings",
      pluralDisplayName: "academicIntegrityScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcademicIntegrityScreening,
    metadata: {
      apiName: "studentIntakeRecord",
      displayName: "studentIntakeRecord",
      pluralDisplayName: "studentIntakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasWorkplaceSafetyTraining = defineLink({
  apiName: "hasWorkplaceSafetyTraining",
  one: {
    object: objStudentIntakeRecord,
    metadata: {
      apiName: "workplaceSafetyTrainingRecords",
      displayName: "workplaceSafetyTrainingRecords",
      pluralDisplayName: "workplaceSafetyTrainingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkplaceSafetyTrainingRecord,
    metadata: {
      apiName: "studentIntakeRecord",
      displayName: "studentIntakeRecord",
      pluralDisplayName: "studentIntakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLeadsToCertification = defineLink({
  apiName: "leadsToCertification",
  one: {
    object: objWorkplaceSafetyTrainingRecord,
    metadata: {
      apiName: "certificationFinalizations",
      displayName: "certificationFinalizations",
      pluralDisplayName: "certificationFinalizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationFinalization,
    metadata: {
      apiName: "workplaceSafetyTrainingRecord",
      displayName: "workplaceSafetyTrainingRecord",
      pluralDisplayName: "workplaceSafetyTrainingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResultsInGraduation = defineLink({
  apiName: "resultsInGraduation",
  one: {
    object: objCertificationFinalization,
    metadata: {
      apiName: "graduationFinalizations",
      displayName: "graduationFinalizations",
      pluralDisplayName: "graduationFinalizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraduationFinalization,
    metadata: {
      apiName: "certificationFinalization",
      displayName: "certificationFinalization",
      pluralDisplayName: "certificationFinalization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStudentIntake = defineCreateObjectAction({
  objectType: objStudentIntakeRecord,
  apiName: "register-student-intake",
  displayName: "Register Student Intake",
  description: "Creates a new student intake record with eligibility evaluation based on prior education and application data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    studentName: reqStr(),
    enrollmentDate: reqTs(),
    priorEducationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "conduct-jurisdiction-assessment",
  displayName: "Conduct Jurisdiction Assessment",
  description: "Initiates and records a jurisdictional compliance assessment for a student's vocational education application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformIntegrityScreening = defineCreateObjectAction({
  objectType: objAcademicIntegrityScreening,
  apiName: "perform-integrity-screening",
  displayName: "Perform Academic Integrity Screening",
  description: "Triggers an academic integrity review and records the screening outcome for a student.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningDate: reqTs(),
    integrityScore: reqDbl(),
    hasViolations: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyTrainingCompletion = defineCreateObjectAction({
  objectType: objWorkplaceSafetyTrainingRecord,
  apiName: "record-safety-training-completion",
  displayName: "Record Safety Training Completion",
  description: "Logs the completion of mandatory workplace-safety training and issues certification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trainingCompletedDate: reqTs(),
    trainingHours: reqInt(),
    isCertified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeCertification = defineCreateObjectAction({
  objectType: objCertificationFinalization,
  apiName: "finalize-certification",
  displayName: "Finalize Certification",
  description: "Completes the certification process by verifying all prerequisites and issuing the official certification code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificationCode: reqStr(),
    finalizationDate: reqTs(),
    cumulativeGpa: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeGraduation = defineCreateObjectAction({
  objectType: objGraduationFinalization,
  apiName: "finalize-graduation",
  displayName: "Finalize Graduation",
  description: "Executes the final graduation administrative step, issuing the diploma and closing the student's academic record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graduationDate: reqTs(),
    diplomaNumber: reqStr(),
    isGraduated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
