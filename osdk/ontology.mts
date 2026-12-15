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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1113 under ADR-2608130100 and ADR-0093.",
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

export const objVillageCommunity = defineObject({
  apiName: "VillageCommunity",
  displayName: "Village Community",
  pluralDisplayName: "Village Communitys",
  description: "A traditional village or community governed by a customary chief, representing the population and territory under the chief's administrative oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    communityName: str(),
    populationCount: int(),
    territoryArea: dbl(),
    foundingDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChiefRecord = defineObject({
  apiName: "ChiefRecord",
  displayName: "Chief Record",
  pluralDisplayName: "Chief Records",
  description: "Administrative record of a traditional chief or village head, tracking their tenure, authority scope, and administrative responsibilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chiefName: str(),
    appointmentDate: ts(),
    tenureYears: int(),
    authorityScope: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrespondenceDraft = defineObject({
  apiName: "CorrespondenceDraft",
  displayName: "Correspondence Draft",
  pluralDisplayName: "Correspondence Drafts",
  description: "A draft of official correspondence prepared by the administrative support actor for the chief's review and signature.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectLine: str(),
    draftContent: str(),
    isReviewed: bool(),
    isSigned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunityMeeting = defineObject({
  apiName: "CommunityMeeting",
  displayName: "Community Meeting",
  pluralDisplayName: "Community Meetings",
  description: "A scheduled community meeting convened under the chief's authority for governance, deliberation, or administrative purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meetingTitle: str(),
    scheduledDate: ts(),
    expectedAttendees: int(),
    meetingLocation: str(),
    isHeld: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdministrativeRecord = defineObject({
  apiName: "AdministrativeRecord",
  displayName: "Administrative Record",
  pluralDisplayName: "Administrative Records",
  description: "An administrative record logged by the support actor for population tracking, resource registration, or community documentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    recordContent: str(),
    loggedAt: ts(),
    isVerified: bool(),
    archiveStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governor-gated policy that constrains the administrative support actor's actions, ensuring it never issues customary rulings or authority decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyDescription: str(),
    enforcementLevel: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkChiefGovernsCommunity = defineLink({
  apiName: "chiefGovernsCommunity",
  one: {
    object: objChiefRecord,
    metadata: {
      apiName: "governedCommunities",
      displayName: "governedCommunities",
      pluralDisplayName: "governedCommunities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVillageCommunity,
    metadata: {
      apiName: "governingChief",
      displayName: "governingChief",
      pluralDisplayName: "governingChief",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChiefReviewsCorrespondence = defineLink({
  apiName: "chiefReviewsCorrespondence",
  one: {
    object: objChiefRecord,
    metadata: {
      apiName: "reviewedDrafts",
      displayName: "reviewedDrafts",
      pluralDisplayName: "reviewedDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorrespondenceDraft,
    metadata: {
      apiName: "reviewingChief",
      displayName: "reviewingChief",
      pluralDisplayName: "reviewingChief",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommunityHostsMeeting = defineLink({
  apiName: "communityHostsMeeting",
  one: {
    object: objVillageCommunity,
    metadata: {
      apiName: "hostedMeetings",
      displayName: "hostedMeetings",
      pluralDisplayName: "hostedMeetings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityMeeting,
    metadata: {
      apiName: "hostCommunity",
      displayName: "hostCommunity",
      pluralDisplayName: "hostCommunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommunityContainsRecord = defineLink({
  apiName: "communityContainsRecord",
  one: {
    object: objVillageCommunity,
    metadata: {
      apiName: "loggedRecords",
      displayName: "loggedRecords",
      pluralDisplayName: "loggedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdministrativeRecord,
    metadata: {
      apiName: "belongingCommunity",
      displayName: "belongingCommunity",
      pluralDisplayName: "belongingCommunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyConstrainsActor = defineLink({
  apiName: "policyConstrainsActor",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "constrainedChiefRecords",
      displayName: "constrainedChiefRecords",
      pluralDisplayName: "constrainedChiefRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChiefRecord,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftCorrespondence = defineCreateObjectAction({
  objectType: objCorrespondenceDraft,
  apiName: "draft-correspondence",
  displayName: "Draft Correspondence",
  description: "Creates a new correspondence draft for the chief's review and signature, ensuring no customary rulings are issued.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectLine: reqStr(),
    draftContent: reqStr(),
    isReviewed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleCommunityMeeting = defineCreateObjectAction({
  objectType: objCommunityMeeting,
  apiName: "schedule-community-meeting",
  displayName: "Schedule Community Meeting",
  description: "Schedules a new community meeting on the chief's authority, recording date, location, and expected attendees.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meetingTitle: reqStr(),
    scheduledDate: reqTs(),
    expectedAttendees: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAdministrativeRecord = defineCreateObjectAction({
  objectType: objAdministrativeRecord,
  apiName: "log-administrative-record",
  displayName: "Log Administrative Record",
  description: "Logs a new administrative record (population, resource registration, etc.) for the chief's verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    recordContent: reqStr(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewCorrespondenceDraft = defineCreateObjectAction({
  objectType: objCorrespondenceDraft,
  apiName: "review-correspondence-draft",
  displayName: "Review Correspondence Draft",
  description: "Marks a correspondence draft as reviewed by the chief, updating the review status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectLine: reqStr(),
    draftContent: reqStr(),
    isReviewed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignCorrespondence = defineCreateObjectAction({
  objectType: objCorrespondenceDraft,
  apiName: "sign-correspondence",
  displayName: "Sign Correspondence",
  description: "Marks a reviewed correspondence draft as signed by the chief, completing the approval workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectLine: reqStr(),
    draftContent: reqStr(),
    isReviewed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies an existing governor policy to adjust enforcement levels or scope of constraints on the administrative actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyDescription: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
