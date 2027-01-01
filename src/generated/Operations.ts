// Generated from App Store Connect 4.6.1 by scripts/codegen/generate.ts. Do not edit.
import type { Schemas } from './Schemas.js';

export interface Operations {
  "accessibilityDeclarations_createInstance": {
    input: { body: Schemas["AccessibilityDeclarationCreateRequest"]; };
    output: Schemas["AccessibilityDeclarationResponse"];
  };
  "accessibilityDeclarations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[accessibilityDeclarations]"?: Array<("deviceFamily" | "state" | "supportsAudioDescriptions" | "supportsCaptions" | "supportsDarkInterface" | "supportsDifferentiateWithoutColorAlone" | "supportsLargerText" | "supportsReducedMotion" | "supportsSufficientContrast" | "supportsVoiceControl" | "supportsVoiceover")>; }; };
    output: Schemas["AccessibilityDeclarationResponse"];
  };
  "accessibilityDeclarations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AccessibilityDeclarationUpdateRequest"]; };
    output: Schemas["AccessibilityDeclarationResponse"];
  };
  "accessibilityDeclarations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "actors_getCollection": {
    input: { query: { "filter[id]": Array<string>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "limit"?: number; }; };
    output: Schemas["ActorsResponse"];
  };
  "actors_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; }; };
    output: Schemas["ActorResponse"];
  };
  "ageRatingDeclarations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AgeRatingDeclarationUpdateRequest"]; };
    output: Schemas["AgeRatingDeclarationResponse"];
  };
  "alternativeDistributionDomains_getCollection": {
    input: { query?: { "fields[alternativeDistributionDomains]"?: Array<("domain" | "referenceName" | "createdDate")>; "limit"?: number; }; };
    output: Schemas["AlternativeDistributionDomainsResponse"];
  };
  "alternativeDistributionDomains_createInstance": {
    input: { body: Schemas["AlternativeDistributionDomainCreateRequest"]; };
    output: Schemas["AlternativeDistributionDomainResponse"];
  };
  "alternativeDistributionDomains_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionDomains]"?: Array<("domain" | "referenceName" | "createdDate")>; }; };
    output: Schemas["AlternativeDistributionDomainResponse"];
  };
  "alternativeDistributionDomains_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "alternativeDistributionKeys_getCollection": {
    input: { query?: { "exists[app]"?: boolean; "fields[alternativeDistributionKeys]"?: Array<("publicKey")>; "limit"?: number; }; };
    output: Schemas["AlternativeDistributionKeysResponse"];
  };
  "alternativeDistributionKeys_createInstance": {
    input: { body: Schemas["AlternativeDistributionKeyCreateRequest"]; };
    output: Schemas["AlternativeDistributionKeyResponse"];
  };
  "alternativeDistributionKeys_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionKeys]"?: Array<("publicKey")>; }; };
    output: Schemas["AlternativeDistributionKeyResponse"];
  };
  "alternativeDistributionKeys_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "alternativeDistributionPackageDeltas_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionPackageDeltas]"?: Array<("url" | "urlExpirationDate" | "alternativeDistributionKeyBlob" | "fileChecksum")>; }; };
    output: Schemas["AlternativeDistributionPackageDeltaResponse"];
  };
  "alternativeDistributionPackageVariants_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionPackageVariants]"?: Array<("url" | "urlExpirationDate" | "alternativeDistributionKeyBlob" | "fileChecksum")>; }; };
    output: Schemas["AlternativeDistributionPackageVariantResponse"];
  };
  "alternativeDistributionPackageVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionPackageVersions]"?: Array<("url" | "urlExpirationDate" | "version" | "fileChecksum" | "state" | "variants" | "deltas" | "alternativeDistributionPackage")>; "fields[alternativeDistributionPackageVariants]"?: Array<("url" | "urlExpirationDate" | "alternativeDistributionKeyBlob" | "fileChecksum")>; "fields[alternativeDistributionPackageDeltas]"?: Array<("url" | "urlExpirationDate" | "alternativeDistributionKeyBlob" | "fileChecksum")>; "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "include"?: Array<("variants" | "deltas" | "alternativeDistributionPackage")>; "limit[deltas]"?: number; "limit[variants]"?: number; }; };
    output: Schemas["AlternativeDistributionPackageVersionResponse"];
  };
  "alternativeDistributionPackages_createInstance": {
    input: { body: Schemas["AlternativeDistributionPackageCreateRequest"]; };
    output: Schemas["AlternativeDistributionPackageResponse"];
  };
  "alternativeDistributionPackages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "fields[alternativeDistributionPackageVersions]"?: Array<("url" | "urlExpirationDate" | "version" | "fileChecksum" | "state" | "variants" | "deltas" | "alternativeDistributionPackage")>; "include"?: Array<("versions")>; "limit[versions]"?: number; }; };
    output: Schemas["AlternativeDistributionPackageResponse"];
  };
  "analyticsReportInstances_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[analyticsReportInstances]"?: Array<("granularity" | "processingDate" | "segments")>; }; };
    output: Schemas["AnalyticsReportInstanceResponse"];
  };
  "analyticsReportRequests_createInstance": {
    input: { body: Schemas["AnalyticsReportRequestCreateRequest"]; };
    output: Schemas["AnalyticsReportRequestResponse"];
  };
  "analyticsReportRequests_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[analyticsReportRequests]"?: Array<("accessType" | "stoppedDueToInactivity" | "reports")>; "fields[analyticsReports]"?: Array<("name" | "category" | "instances")>; "include"?: Array<("reports")>; "limit[reports]"?: number; }; };
    output: Schemas["AnalyticsReportRequestResponse"];
  };
  "analyticsReportRequests_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "analyticsReportSegments_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[analyticsReportSegments]"?: Array<("checksum" | "sizeInBytes" | "url")>; }; };
    output: Schemas["AnalyticsReportSegmentResponse"];
  };
  "analyticsReports_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[analyticsReports]"?: Array<("name" | "category" | "instances")>; }; };
    output: Schemas["AnalyticsReportResponse"];
  };
  "androidToIosAppMappingDetails_createInstance": {
    input: { body: Schemas["AndroidToIosAppMappingDetailCreateRequest"]; };
    output: Schemas["AndroidToIosAppMappingDetailResponse"];
  };
  "androidToIosAppMappingDetails_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[androidToIosAppMappingDetails]"?: Array<("packageName" | "appSigningKeyPublicCertificateSha256Fingerprints")>; }; };
    output: Schemas["AndroidToIosAppMappingDetailResponse"];
  };
  "androidToIosAppMappingDetails_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AndroidToIosAppMappingDetailUpdateRequest"]; };
    output: Schemas["AndroidToIosAppMappingDetailResponse"];
  };
  "androidToIosAppMappingDetails_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appAssetLibraries_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appAssetLibraries]"?: Array<("images" | "videos")>; }; };
    output: Schemas["AppAssetLibraryResponse"];
  };
  "appAssetLibraryImages_createInstance": {
    input: { body: Schemas["AppAssetLibraryImageCreateRequest"]; };
    output: Schemas["AppAssetLibraryImageResponse"];
  };
  "appAssetLibraryImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "include"?: Array<("placements")>; "limit[placements]"?: number; }; };
    output: Schemas["AppAssetLibraryImageResponse"];
  };
  "appAssetLibraryImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppAssetLibraryImageUpdateRequest"]; };
    output: Schemas["AppAssetLibraryImageResponse"];
  };
  "appAssetLibraryImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appAssetLibraryPlacementOrderingRequests_createInstance": {
    input: { query?: { "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "include"?: Array<("orderedPlacements")>; "limit[orderedPlacements]"?: number; "fields[appAssetLibraryPlacementOrderingRequests]"?: Array<("orderedPlacements")>; }; body: Schemas["AppAssetLibraryPlacementOrderingRequestCreateRequest"]; };
    output: Schemas["AppAssetLibraryPlacementOrderingRequestResponse"];
  };
  "appAssetLibraryPlacements_createInstance": {
    input: { body: Schemas["AppAssetLibraryPlacementCreateRequest"]; };
    output: Schemas["AppAssetLibraryPlacementResponse"];
  };
  "appAssetLibraryPlacements_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "include"?: Array<("image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; }; };
    output: Schemas["AppAssetLibraryPlacementResponse"];
  };
  "appAssetLibraryPlacements_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appAssetLibraryRefData_getCollection": {
    input: { query?: { "filter[placementTypes]"?: Array<string>; "filter[placementProfileGroups]"?: Array<string>; "filter[features]"?: Array<string>; "filter[specs]"?: Array<string>; "fields[appAssetLibraryRefData]"?: Array<("features" | "placementProfileGroups" | "imageSpecs" | "videoSpecs" | "placementTypes" | "displayClasses")>; }; };
    output: Schemas["AppAssetLibraryRefDataResponse"];
  };
  "appAssetLibraryRefData_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appAssetLibraryRefData]"?: Array<("features" | "placementProfileGroups" | "imageSpecs" | "videoSpecs" | "placementTypes" | "displayClasses")>; }; };
    output: Schemas["AppAssetLibraryRefDatumResponse"];
  };
  "appAssetLibraryVideos_createInstance": {
    input: { body: Schemas["AppAssetLibraryVideoCreateRequest"]; };
    output: Schemas["AppAssetLibraryVideoResponse"];
  };
  "appAssetLibraryVideos_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "include"?: Array<("placements")>; "limit[placements]"?: number; }; };
    output: Schemas["AppAssetLibraryVideoResponse"];
  };
  "appAssetLibraryVideos_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppAssetLibraryVideoUpdateRequest"]; };
    output: Schemas["AppAssetLibraryVideoResponse"];
  };
  "appAssetLibraryVideos_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appAvailabilitiesV2_createInstance": {
    input: { body: Schemas["AppAvailabilityV2CreateRequest"]; };
    output: Schemas["AppAvailabilityV2Response"];
  };
  "appAvailabilitiesV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appAvailabilities]"?: Array<("availableInNewTerritories" | "territoryAvailabilities")>; "fields[territoryAvailabilities]"?: Array<("available" | "releaseDate" | "preOrderEnabled" | "preOrderPublishDate" | "contentStatuses" | "territory")>; "include"?: Array<("territoryAvailabilities")>; "limit[territoryAvailabilities]"?: number; }; };
    output: Schemas["AppAvailabilityV2Response"];
  };
  "appCategories_getCollection": {
    input: { query?: { "filter[platforms]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "exists[parent]"?: boolean; "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "limit"?: number; "include"?: Array<("subcategories" | "parent")>; "limit[subcategories]"?: number; }; };
    output: Schemas["AppCategoriesResponse"];
  };
  "appCategories_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "include"?: Array<("subcategories" | "parent")>; "limit[subcategories]"?: number; }; };
    output: Schemas["AppCategoryResponse"];
  };
  "appClipAdvancedExperienceImages_createInstance": {
    input: { body: Schemas["AppClipAdvancedExperienceImageCreateRequest"]; };
    output: Schemas["AppClipAdvancedExperienceImageResponse"];
  };
  "appClipAdvancedExperienceImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appClipAdvancedExperienceImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["AppClipAdvancedExperienceImageResponse"];
  };
  "appClipAdvancedExperienceImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppClipAdvancedExperienceImageUpdateRequest"]; };
    output: Schemas["AppClipAdvancedExperienceImageResponse"];
  };
  "appClipAdvancedExperiences_createInstance": {
    input: { body: Schemas["AppClipAdvancedExperienceCreateRequest"]; };
    output: Schemas["AppClipAdvancedExperienceResponse"];
  };
  "appClipAdvancedExperiences_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appClipAdvancedExperiences]"?: Array<("link" | "version" | "status" | "action" | "isPoweredBy" | "place" | "placeStatus" | "businessCategory" | "defaultLanguage" | "appClip" | "headerImage" | "localizations")>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[appClipAdvancedExperienceImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "fields[appClipAdvancedExperienceLocalizations]"?: Array<("language" | "title" | "subtitle")>; "include"?: Array<("appClip" | "headerImage" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["AppClipAdvancedExperienceResponse"];
  };
  "appClipAdvancedExperiences_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppClipAdvancedExperienceUpdateRequest"]; };
    output: Schemas["AppClipAdvancedExperienceResponse"];
  };
  "appClipAppStoreReviewDetails_createInstance": {
    input: { body: Schemas["AppClipAppStoreReviewDetailCreateRequest"]; };
    output: Schemas["AppClipAppStoreReviewDetailResponse"];
  };
  "appClipAppStoreReviewDetails_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appClipAppStoreReviewDetails]"?: Array<("invocationUrls" | "appClipDefaultExperience")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "include"?: Array<("appClipDefaultExperience")>; }; };
    output: Schemas["AppClipAppStoreReviewDetailResponse"];
  };
  "appClipAppStoreReviewDetails_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppClipAppStoreReviewDetailUpdateRequest"]; };
    output: Schemas["AppClipAppStoreReviewDetailResponse"];
  };
  "appClipDefaultExperienceLocalizations_createInstance": {
    input: { body: Schemas["AppClipDefaultExperienceLocalizationCreateRequest"]; };
    output: Schemas["AppClipDefaultExperienceLocalizationResponse"];
  };
  "appClipDefaultExperienceLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appClipDefaultExperienceLocalizations]"?: Array<("locale" | "subtitle" | "appClipDefaultExperience" | "appClipHeaderImage")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appClipHeaderImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "appClipDefaultExperienceLocalization")>; "include"?: Array<("appClipDefaultExperience" | "appClipHeaderImage")>; }; };
    output: Schemas["AppClipDefaultExperienceLocalizationResponse"];
  };
  "appClipDefaultExperienceLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppClipDefaultExperienceLocalizationUpdateRequest"]; };
    output: Schemas["AppClipDefaultExperienceLocalizationResponse"];
  };
  "appClipDefaultExperienceLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appClipDefaultExperiences_createInstance": {
    input: { body: Schemas["AppClipDefaultExperienceCreateRequest"]; };
    output: Schemas["AppClipDefaultExperienceResponse"];
  };
  "appClipDefaultExperiences_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appClipDefaultExperienceLocalizations]"?: Array<("locale" | "subtitle" | "appClipDefaultExperience" | "appClipHeaderImage")>; "fields[appClipAppStoreReviewDetails]"?: Array<("invocationUrls" | "appClipDefaultExperience")>; "include"?: Array<("appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "limit[appClipDefaultExperienceLocalizations]"?: number; }; };
    output: Schemas["AppClipDefaultExperienceResponse"];
  };
  "appClipDefaultExperiences_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppClipDefaultExperienceUpdateRequest"]; };
    output: Schemas["AppClipDefaultExperienceResponse"];
  };
  "appClipDefaultExperiences_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appClipHeaderImages_createInstance": {
    input: { body: Schemas["AppClipHeaderImageCreateRequest"]; };
    output: Schemas["AppClipHeaderImageResponse"];
  };
  "appClipHeaderImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appClipHeaderImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "appClipDefaultExperienceLocalization")>; "fields[appClipDefaultExperienceLocalizations]"?: Array<("locale" | "subtitle" | "appClipDefaultExperience" | "appClipHeaderImage")>; "include"?: Array<("appClipDefaultExperienceLocalization")>; }; };
    output: Schemas["AppClipHeaderImageResponse"];
  };
  "appClipHeaderImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppClipHeaderImageUpdateRequest"]; };
    output: Schemas["AppClipHeaderImageResponse"];
  };
  "appClipHeaderImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appClips_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "include"?: Array<("app" | "appClipDefaultExperiences")>; "limit[appClipDefaultExperiences]"?: number; }; };
    output: Schemas["AppClipResponse"];
  };
  "appCustomProductPageLocalizations_createInstance": {
    input: { body: Schemas["AppCustomProductPageLocalizationCreateRequest"]; };
    output: Schemas["AppCustomProductPageLocalizationResponse"];
  };
  "appCustomProductPageLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageVersions]"?: Array<("version" | "state" | "deepLink" | "appCustomProductPage" | "appCustomProductPageLocalizations")>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "include"?: Array<("appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "limit[appPreviewSets]"?: number; "limit[appScreenshotSets]"?: number; "limit[placements]"?: number; "limit[searchKeywords]"?: number; }; };
    output: Schemas["AppCustomProductPageLocalizationResponse"];
  };
  "appCustomProductPageLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppCustomProductPageLocalizationUpdateRequest"]; };
    output: Schemas["AppCustomProductPageLocalizationResponse"];
  };
  "appCustomProductPageLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appCustomProductPageVersions_createInstance": {
    input: { body: Schemas["AppCustomProductPageVersionCreateRequest"]; };
    output: Schemas["AppCustomProductPageVersionResponse"];
  };
  "appCustomProductPageVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appCustomProductPageVersions]"?: Array<("version" | "state" | "deepLink" | "appCustomProductPage" | "appCustomProductPageLocalizations")>; "fields[appCustomProductPages]"?: Array<("name" | "url" | "visible" | "app" | "appCustomProductPageVersions")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "include"?: Array<("appCustomProductPage" | "appCustomProductPageLocalizations")>; "limit[appCustomProductPageLocalizations]"?: number; }; };
    output: Schemas["AppCustomProductPageVersionResponse"];
  };
  "appCustomProductPageVersions_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppCustomProductPageVersionUpdateRequest"]; };
    output: Schemas["AppCustomProductPageVersionResponse"];
  };
  "appCustomProductPages_createInstance": {
    input: { body: Schemas["AppCustomProductPageCreateRequest"]; };
    output: Schemas["AppCustomProductPageResponse"];
  };
  "appCustomProductPages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appCustomProductPages]"?: Array<("name" | "url" | "visible" | "app" | "appCustomProductPageVersions")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appCustomProductPageVersions]"?: Array<("version" | "state" | "deepLink" | "appCustomProductPage" | "appCustomProductPageLocalizations")>; "include"?: Array<("app" | "appCustomProductPageVersions")>; "limit[appCustomProductPageVersions]"?: number; }; };
    output: Schemas["AppCustomProductPageResponse"];
  };
  "appCustomProductPages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppCustomProductPageUpdateRequest"]; };
    output: Schemas["AppCustomProductPageResponse"];
  };
  "appCustomProductPages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appEncryptionDeclarationDocuments_createInstance": {
    input: { body: Schemas["AppEncryptionDeclarationDocumentCreateRequest"]; };
    output: Schemas["AppEncryptionDeclarationDocumentResponse"];
  };
  "appEncryptionDeclarationDocuments_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appEncryptionDeclarationDocuments]"?: Array<("fileSize" | "fileName" | "assetToken" | "downloadUrl" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["AppEncryptionDeclarationDocumentResponse"];
  };
  "appEncryptionDeclarationDocuments_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppEncryptionDeclarationDocumentUpdateRequest"]; };
    output: Schemas["AppEncryptionDeclarationDocumentResponse"];
  };
  "appEncryptionDeclarations_getCollection": {
    input: { query?: { "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[app]"?: Array<string>; "filter[builds]"?: Array<string>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[appEncryptionDeclarationDocuments]"?: Array<("fileSize" | "fileName" | "assetToken" | "downloadUrl" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState")>; "limit"?: number; "include"?: Array<("app" | "builds" | "appEncryptionDeclarationDocument")>; "limit[builds]"?: number; }; };
    output: Schemas["AppEncryptionDeclarationsResponse"];
  };
  "appEncryptionDeclarations_createInstance": {
    input: { body: Schemas["AppEncryptionDeclarationCreateRequest"]; };
    output: Schemas["AppEncryptionDeclarationResponse"];
  };
  "appEncryptionDeclarations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[appEncryptionDeclarationDocuments]"?: Array<("fileSize" | "fileName" | "assetToken" | "downloadUrl" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState")>; "include"?: Array<("app" | "builds" | "appEncryptionDeclarationDocument")>; "limit[builds]"?: number; }; };
    output: Schemas["AppEncryptionDeclarationResponse"];
  };
  "appEventLocalizations_createInstance": {
    input: { body: Schemas["AppEventLocalizationCreateRequest"]; };
    output: Schemas["AppEventLocalizationResponse"];
  };
  "appEventLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[appEventScreenshots]"?: Array<("fileSize" | "fileName" | "imageAsset" | "assetToken" | "uploadOperations" | "assetDeliveryState" | "appEventAssetType" | "appEventLocalization")>; "fields[appEventVideoClips]"?: Array<("fileSize" | "fileName" | "previewFrameTimeCode" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appEventAssetType" | "appEventLocalization")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "include"?: Array<("appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "limit[appEventScreenshots]"?: number; "limit[appEventVideoClips]"?: number; "limit[placements]"?: number; }; };
    output: Schemas["AppEventLocalizationResponse"];
  };
  "appEventLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppEventLocalizationUpdateRequest"]; };
    output: Schemas["AppEventLocalizationResponse"];
  };
  "appEventLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appEventScreenshots_createInstance": {
    input: { body: Schemas["AppEventScreenshotCreateRequest"]; };
    output: Schemas["AppEventScreenshotResponse"];
  };
  "appEventScreenshots_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appEventScreenshots]"?: Array<("fileSize" | "fileName" | "imageAsset" | "assetToken" | "uploadOperations" | "assetDeliveryState" | "appEventAssetType" | "appEventLocalization")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "include"?: Array<("appEventLocalization")>; }; };
    output: Schemas["AppEventScreenshotResponse"];
  };
  "appEventScreenshots_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppEventScreenshotUpdateRequest"]; };
    output: Schemas["AppEventScreenshotResponse"];
  };
  "appEventScreenshots_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appEventVideoClips_createInstance": {
    input: { body: Schemas["AppEventVideoClipCreateRequest"]; };
    output: Schemas["AppEventVideoClipResponse"];
  };
  "appEventVideoClips_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appEventVideoClips]"?: Array<("fileSize" | "fileName" | "previewFrameTimeCode" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appEventAssetType" | "appEventLocalization")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "include"?: Array<("appEventLocalization")>; }; };
    output: Schemas["AppEventVideoClipResponse"];
  };
  "appEventVideoClips_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppEventVideoClipUpdateRequest"]; };
    output: Schemas["AppEventVideoClipResponse"];
  };
  "appEventVideoClips_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appEvents_createInstance": {
    input: { body: Schemas["AppEventCreateRequest"]; };
    output: Schemas["AppEventResponse"];
  };
  "appEvents_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "include"?: Array<("localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["AppEventResponse"];
  };
  "appEvents_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppEventUpdateRequest"]; };
    output: Schemas["AppEventResponse"];
  };
  "appEvents_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appInfoLocalizations_createInstance": {
    input: { body: Schemas["AppInfoLocalizationCreateRequest"]; };
    output: Schemas["AppInfoLocalizationResponse"];
  };
  "appInfoLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appInfoLocalizations]"?: Array<("locale" | "name" | "subtitle" | "privacyPolicyUrl" | "privacyChoicesUrl" | "privacyPolicyText" | "appInfo")>; "fields[appInfos]"?: Array<("appStoreState" | "state" | "appStoreAgeRating" | "australiaAgeRating" | "brazilAgeRating" | "brazilAgeRatingV2" | "franceAgeRating" | "koreaAgeRating" | "app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo" | "territoryAgeRatings")>; "include"?: Array<("appInfo")>; }; };
    output: Schemas["AppInfoLocalizationResponse"];
  };
  "appInfoLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppInfoLocalizationUpdateRequest"]; };
    output: Schemas["AppInfoLocalizationResponse"];
  };
  "appInfoLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appInfos_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appInfos]"?: Array<("appStoreState" | "state" | "appStoreAgeRating" | "australiaAgeRating" | "brazilAgeRating" | "brazilAgeRatingV2" | "franceAgeRating" | "koreaAgeRating" | "app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo" | "territoryAgeRatings")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[ageRatingDeclarations]"?: Array<("advertising" | "alcoholTobaccoOrDrugUseOrReferences" | "contests" | "datingAndRelationships" | "gambling" | "gamblingSimulated" | "gunsOrOtherWeapons" | "healthOrWellnessTopics" | "kidsAgeBand" | "lootBox" | "medicalOrTreatmentInformation" | "messagingAndChat" | "parentalControls" | "profanityOrCrudeHumor" | "ageAssurance" | "sexualContentGraphicAndNudity" | "sexualContentOrNudity" | "sharedLocation" | "socialMedia" | "socialMediaAgeRestricted" | "horrorOrFearThemes" | "matureOrSuggestiveThemes" | "unrestrictedWebAccess" | "userGeneratedContent" | "violenceCartoonOrFantasy" | "violenceRealisticProlongedGraphicOrSadistic" | "violenceRealistic" | "ageRatingOverride" | "ageRatingOverrideV2" | "koreaAgeRatingOverride" | "gracRatingClassificationNumber" | "developerAgeRatingInfoUrl")>; "fields[appInfoLocalizations]"?: Array<("locale" | "name" | "subtitle" | "privacyPolicyUrl" | "privacyChoicesUrl" | "privacyPolicyText" | "appInfo")>; "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "include"?: Array<("app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo")>; "limit[appInfoLocalizations]"?: number; }; };
    output: Schemas["AppInfoResponse"];
  };
  "appInfos_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppInfoUpdateRequest"]; };
    output: Schemas["AppInfoResponse"];
  };
  "appPreviewSets_createInstance": {
    input: { body: Schemas["AppPreviewSetCreateRequest"]; };
    output: Schemas["AppPreviewSetResponse"];
  };
  "appPreviewSets_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appPreviews]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "previewFrameTimeCode" | "mimeType" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appPreviewSet")>; "include"?: Array<("appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "limit[appPreviews]"?: number; }; };
    output: Schemas["AppPreviewSetResponse"];
  };
  "appPreviewSets_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appPreviews_createInstance": {
    input: { body: Schemas["AppPreviewCreateRequest"]; };
    output: Schemas["AppPreviewResponse"];
  };
  "appPreviews_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appPreviews]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "previewFrameTimeCode" | "mimeType" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appPreviewSet")>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "include"?: Array<("appPreviewSet")>; }; };
    output: Schemas["AppPreviewResponse"];
  };
  "appPreviews_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppPreviewUpdateRequest"]; };
    output: Schemas["AppPreviewResponse"];
  };
  "appPreviews_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appPricePointsV3_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appPricePoints]"?: Array<("customerPrice" | "proceeds" | "app" | "equalizations" | "territory")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("app" | "territory")>; }; };
    output: Schemas["AppPricePointV3Response"];
  };
  "appPriceSchedules_createInstance": {
    input: { body: Schemas["AppPriceScheduleCreateRequest"]; };
    output: Schemas["AppPriceScheduleResponse"];
  };
  "appPriceSchedules_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appPriceSchedules]"?: Array<("app" | "baseTerritory" | "manualPrices" | "automaticPrices")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[territories]"?: Array<("currency")>; "fields[appPrices]"?: Array<("manual" | "startDate" | "endDate" | "appPricePoint" | "territory")>; "include"?: Array<("app" | "baseTerritory" | "manualPrices" | "automaticPrices")>; "limit[automaticPrices]"?: number; "limit[manualPrices]"?: number; }; };
    output: Schemas["AppPriceScheduleResponse"];
  };
  "appScreenshotSets_createInstance": {
    input: { body: Schemas["AppScreenshotSetCreateRequest"]; };
    output: Schemas["AppScreenshotSetResponse"];
  };
  "appScreenshotSets_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "appScreenshotSet")>; "include"?: Array<("appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "limit[appScreenshots]"?: number; }; };
    output: Schemas["AppScreenshotSetResponse"];
  };
  "appScreenshotSets_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appScreenshots_createInstance": {
    input: { body: Schemas["AppScreenshotCreateRequest"]; };
    output: Schemas["AppScreenshotResponse"];
  };
  "appScreenshots_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "appScreenshotSet")>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "include"?: Array<("appScreenshotSet")>; }; };
    output: Schemas["AppScreenshotResponse"];
  };
  "appScreenshots_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppScreenshotUpdateRequest"]; };
    output: Schemas["AppScreenshotResponse"];
  };
  "appScreenshots_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreReviewAttachments_createInstance": {
    input: { body: Schemas["AppStoreReviewAttachmentCreateRequest"]; };
    output: Schemas["AppStoreReviewAttachmentResponse"];
  };
  "appStoreReviewAttachments_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appStoreReviewAttachments]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreReviewDetail")>; "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "include"?: Array<("appStoreReviewDetail")>; }; };
    output: Schemas["AppStoreReviewAttachmentResponse"];
  };
  "appStoreReviewAttachments_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppStoreReviewAttachmentUpdateRequest"]; };
    output: Schemas["AppStoreReviewAttachmentResponse"];
  };
  "appStoreReviewAttachments_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreReviewDetails_createInstance": {
    input: { body: Schemas["AppStoreReviewDetailCreateRequest"]; };
    output: Schemas["AppStoreReviewDetailResponse"];
  };
  "appStoreReviewDetails_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appStoreReviewAttachments]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreReviewDetail")>; "include"?: Array<("appStoreVersion" | "appStoreReviewAttachments")>; "limit[appStoreReviewAttachments]"?: number; }; };
    output: Schemas["AppStoreReviewDetailResponse"];
  };
  "appStoreReviewDetails_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppStoreReviewDetailUpdateRequest"]; };
    output: Schemas["AppStoreReviewDetailResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_createInstance": {
    input: { body: Schemas["AppStoreVersionExperimentTreatmentLocalizationCreateRequest"]; };
    output: Schemas["AppStoreVersionExperimentTreatmentLocalizationResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "include"?: Array<("appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "limit[appPreviewSets]"?: number; "limit[appScreenshotSets]"?: number; "limit[placements]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentLocalizationResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreVersionExperimentTreatments_createInstance": {
    input: { body: Schemas["AppStoreVersionExperimentTreatmentCreateRequest"]; };
    output: Schemas["AppStoreVersionExperimentTreatmentResponse"];
  };
  "appStoreVersionExperimentTreatments_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "include"?: Array<("appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "limit[appStoreVersionExperimentTreatmentLocalizations]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentResponse"];
  };
  "appStoreVersionExperimentTreatments_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionExperimentTreatmentUpdateRequest"]; };
    output: Schemas["AppStoreVersionExperimentTreatmentResponse"];
  };
  "appStoreVersionExperimentTreatments_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreVersionExperimentsV2_createInstance": {
    input: { body: Schemas["AppStoreVersionExperimentV2CreateRequest"]; };
    output: Schemas["AppStoreVersionExperimentV2Response"];
  };
  "appStoreVersionExperimentsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionExperiments]"?: Array<("name" | "platform" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "include"?: Array<("app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "limit[appStoreVersionExperimentTreatments]"?: number; "limit[controlVersions]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentV2Response"];
  };
  "appStoreVersionExperimentsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionExperimentV2UpdateRequest"]; };
    output: Schemas["AppStoreVersionExperimentV2Response"];
  };
  "appStoreVersionExperimentsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreVersionExperiments_createInstance": {
    input: { body: Schemas["AppStoreVersionExperimentCreateRequest"]; };
    output: Schemas["AppStoreVersionExperimentResponse"];
  };
  "appStoreVersionExperiments_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "include"?: Array<("appStoreVersion" | "appStoreVersionExperimentTreatments")>; "limit[appStoreVersionExperimentTreatments]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentResponse"];
  };
  "appStoreVersionExperiments_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionExperimentUpdateRequest"]; };
    output: Schemas["AppStoreVersionExperimentResponse"];
  };
  "appStoreVersionExperiments_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreVersionLocalizations_createInstance": {
    input: { body: Schemas["AppStoreVersionLocalizationCreateRequest"]; };
    output: Schemas["AppStoreVersionLocalizationResponse"];
  };
  "appStoreVersionLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "include"?: Array<("appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "limit[appPreviewSets]"?: number; "limit[appScreenshotSets]"?: number; "limit[placements]"?: number; "limit[searchKeywords]"?: number; }; };
    output: Schemas["AppStoreVersionLocalizationResponse"];
  };
  "appStoreVersionLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionLocalizationUpdateRequest"]; };
    output: Schemas["AppStoreVersionLocalizationResponse"];
  };
  "appStoreVersionLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreVersionPhasedReleases_createInstance": {
    input: { body: Schemas["AppStoreVersionPhasedReleaseCreateRequest"]; };
    output: Schemas["AppStoreVersionPhasedReleaseResponse"];
  };
  "appStoreVersionPhasedReleases_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionPhasedReleaseUpdateRequest"]; };
    output: Schemas["AppStoreVersionPhasedReleaseResponse"];
  };
  "appStoreVersionPhasedReleases_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreVersionPromotions_createInstance": {
    input: { body: Schemas["AppStoreVersionPromotionCreateRequest"]; };
    output: Schemas["AppStoreVersionPromotionResponse"];
  };
  "appStoreVersionReleaseRequests_createInstance": {
    input: { body: Schemas["AppStoreVersionReleaseRequestCreateRequest"]; };
    output: Schemas["AppStoreVersionReleaseRequestResponse"];
  };
  "appStoreVersionSubmissions_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appStoreVersions_createInstance": {
    input: { body: Schemas["AppStoreVersionCreateRequest"]; };
    output: Schemas["AppStoreVersionResponse"];
  };
  "appStoreVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[appStoreVersionPhasedReleases]"?: Array<("phasedReleaseState" | "startDate" | "totalPauseDuration" | "currentDayNumber")>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[routingAppCoverages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreVersion")>; "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "fields[appStoreVersionSubmissions]"?: Array<("appStoreVersion")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "include"?: Array<("app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "alternativeDistributionPackage")>; "limit[appStoreVersionExperiments]"?: number; "limit[appStoreVersionExperimentsV2]"?: number; "limit[appStoreVersionLocalizations]"?: number; }; };
    output: Schemas["AppStoreVersionResponse"];
  };
  "appStoreVersions_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionUpdateRequest"]; };
    output: Schemas["AppStoreVersionResponse"];
  };
  "appStoreVersions_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "appTags_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppTagUpdateRequest"]; };
    output: Schemas["AppTagResponse"];
  };
  "apps_getCollection": {
    input: { query?: { "filter[name]"?: Array<string>; "filter[bundleId]"?: Array<string>; "filter[sku]"?: Array<string>; "filter[appStoreVersions.appStoreState]"?: Array<("ACCEPTED" | "DEVELOPER_REMOVED_FROM_SALE" | "DEVELOPER_REJECTED" | "IN_REVIEW" | "INVALID_BINARY" | "METADATA_REJECTED" | "PENDING_APPLE_RELEASE" | "PENDING_CONTRACT" | "PENDING_DEVELOPER_RELEASE" | "PREPARE_FOR_SUBMISSION" | "PREORDER_READY_FOR_SALE" | "PROCESSING_FOR_APP_STORE" | "READY_FOR_REVIEW" | "READY_FOR_SALE" | "REJECTED" | "REMOVED_FROM_SALE" | "WAITING_FOR_EXPORT_COMPLIANCE" | "WAITING_FOR_REVIEW" | "REPLACED_WITH_NEW_VERSION" | "NOT_APPLICABLE")>; "filter[appStoreVersions.platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[appStoreVersions.appVersionState]"?: Array<("ACCEPTED" | "DEVELOPER_REJECTED" | "IN_REVIEW" | "INVALID_BINARY" | "METADATA_REJECTED" | "PENDING_APPLE_RELEASE" | "PENDING_DEVELOPER_RELEASE" | "PREPARE_FOR_SUBMISSION" | "PROCESSING_FOR_DISTRIBUTION" | "READY_FOR_DISTRIBUTION" | "READY_FOR_REVIEW" | "REJECTED" | "REPLACED_WITH_NEW_VERSION" | "WAITING_FOR_EXPORT_COMPLIANCE" | "WAITING_FOR_REVIEW")>; "filter[reviewSubmissions.state]"?: Array<("READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "UNRESOLVED_ISSUES" | "CANCELING" | "COMPLETING" | "COMPLETE")>; "filter[reviewSubmissions.platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[appStoreVersions]"?: Array<string>; "filter[id]"?: Array<string>; "exists[gameCenterEnabledVersions]"?: boolean; "sort"?: Array<("name" | "-name" | "bundleId" | "-bundleId" | "sku" | "-sku")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[buildIcons]"?: Array<("iconAsset" | "iconType" | "masked" | "name")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[betaAppLocalizations]"?: Array<("feedbackEmail" | "marketingUrl" | "privacyPolicyUrl" | "tvOsPrivacyPolicy" | "description" | "locale" | "app")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaLicenseAgreements]"?: Array<("agreementText" | "app")>; "fields[betaAppReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "app")>; "fields[appInfos]"?: Array<("appStoreState" | "state" | "appStoreAgeRating" | "australiaAgeRating" | "brazilAgeRating" | "brazilAgeRatingV2" | "franceAgeRating" | "koreaAgeRating" | "app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo" | "territoryAgeRatings")>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[endUserLicenseAgreements]"?: Array<("agreementText" | "app" | "territories")>; "fields[inAppPurchases]"?: Array<("referenceName" | "productId" | "inAppPurchaseType" | "state" | "apps" | "name" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "fields[gameCenterEnabledVersions]"?: Array<("platform" | "versionString" | "iconAsset" | "compatibleVersions" | "app")>; "fields[appCustomProductPages]"?: Array<("name" | "url" | "visible" | "app" | "appCustomProductPageVersions")>; "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[reviewSubmissions]"?: Array<("platform" | "submittedDate" | "state" | "app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "fields[subscriptionGracePeriods]"?: Array<("optIn" | "sandboxOptIn" | "duration" | "renewalType")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "platform" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "fields[androidToIosAppMappingDetails]"?: Array<("packageName" | "appSigningKeyPublicCertificateSha256Fingerprints")>; "limit"?: number; "include"?: Array<("appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaGroups" | "appStoreVersions" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "endUserLicenseAgreement" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "androidToIosAppMappingDetails")>; "limit[androidToIosAppMappingDetails]"?: number; "limit[appClips]"?: number; "limit[appCustomProductPages]"?: number; "limit[appEncryptionDeclarations]"?: number; "limit[appEvents]"?: number; "limit[appInfos]"?: number; "limit[appStoreVersionExperimentsV2]"?: number; "limit[appStoreVersions]"?: number; "limit[betaAppLocalizations]"?: number; "limit[betaGroups]"?: number; "limit[builds]"?: number; "limit[gameCenterEnabledVersions]"?: number; "limit[inAppPurchases]"?: number; "limit[inAppPurchasesV2]"?: number; "limit[preReleaseVersions]"?: number; "limit[promotedPurchases]"?: number; "limit[retentionMessages]"?: number; "limit[reviewSubmissions]"?: number; "limit[subscriptionGroups]"?: number; }; };
    output: Schemas["AppsResponse"];
  };
  "apps_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[buildIcons]"?: Array<("iconAsset" | "iconType" | "masked" | "name")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[betaAppLocalizations]"?: Array<("feedbackEmail" | "marketingUrl" | "privacyPolicyUrl" | "tvOsPrivacyPolicy" | "description" | "locale" | "app")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaLicenseAgreements]"?: Array<("agreementText" | "app")>; "fields[betaAppReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "app")>; "fields[appInfos]"?: Array<("appStoreState" | "state" | "appStoreAgeRating" | "australiaAgeRating" | "brazilAgeRating" | "brazilAgeRatingV2" | "franceAgeRating" | "koreaAgeRating" | "app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo" | "territoryAgeRatings")>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[endUserLicenseAgreements]"?: Array<("agreementText" | "app" | "territories")>; "fields[inAppPurchases]"?: Array<("referenceName" | "productId" | "inAppPurchaseType" | "state" | "apps" | "name" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "fields[gameCenterEnabledVersions]"?: Array<("platform" | "versionString" | "iconAsset" | "compatibleVersions" | "app")>; "fields[appCustomProductPages]"?: Array<("name" | "url" | "visible" | "app" | "appCustomProductPageVersions")>; "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[reviewSubmissions]"?: Array<("platform" | "submittedDate" | "state" | "app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "fields[subscriptionGracePeriods]"?: Array<("optIn" | "sandboxOptIn" | "duration" | "renewalType")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "platform" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "fields[androidToIosAppMappingDetails]"?: Array<("packageName" | "appSigningKeyPublicCertificateSha256Fingerprints")>; "include"?: Array<("appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaGroups" | "appStoreVersions" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "endUserLicenseAgreement" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "androidToIosAppMappingDetails")>; "limit[androidToIosAppMappingDetails]"?: number; "limit[appClips]"?: number; "limit[appCustomProductPages]"?: number; "limit[appEncryptionDeclarations]"?: number; "limit[appEvents]"?: number; "limit[appInfos]"?: number; "limit[appStoreVersionExperimentsV2]"?: number; "limit[appStoreVersions]"?: number; "limit[betaAppLocalizations]"?: number; "limit[betaGroups]"?: number; "limit[builds]"?: number; "limit[gameCenterEnabledVersions]"?: number; "limit[inAppPurchases]"?: number; "limit[inAppPurchasesV2]"?: number; "limit[preReleaseVersions]"?: number; "limit[promotedPurchases]"?: number; "limit[retentionMessages]"?: number; "limit[reviewSubmissions]"?: number; "limit[subscriptionGroups]"?: number; }; };
    output: Schemas["AppResponse"];
  };
  "apps_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["AppUpdateRequest"]; };
    output: Schemas["AppResponse"];
  };
  "backgroundAssetUploadFiles_createInstance": {
    input: { body: Schemas["BackgroundAssetUploadFileCreateRequest"]; };
    output: Schemas["BackgroundAssetUploadFileResponse"];
  };
  "backgroundAssetUploadFiles_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[backgroundAssetUploadFiles]"?: Array<("assetDeliveryState" | "assetToken" | "assetType" | "fileName" | "fileSize" | "sourceFileChecksum" | "sourceFileChecksums" | "uploadOperations")>; }; };
    output: Schemas["BackgroundAssetUploadFileResponse"];
  };
  "backgroundAssetUploadFiles_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BackgroundAssetUploadFileUpdateRequest"]; };
    output: Schemas["BackgroundAssetUploadFileResponse"];
  };
  "backgroundAssetVersionAppStoreReleases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[backgroundAssetVersionAppStoreReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetVersions]"?: Array<("createdDate" | "platforms" | "state" | "stateDetails" | "version" | "locale" | "backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile" | "backgroundAssetUploadFiles")>; "include"?: Array<("backgroundAssetVersion")>; }; };
    output: Schemas["BackgroundAssetVersionAppStoreReleaseResponse"];
  };
  "backgroundAssetVersionExternalBetaReleases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[backgroundAssetVersionExternalBetaReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetVersions]"?: Array<("createdDate" | "platforms" | "state" | "stateDetails" | "version" | "locale" | "backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile" | "backgroundAssetUploadFiles")>; "include"?: Array<("backgroundAssetVersion")>; }; };
    output: Schemas["BackgroundAssetVersionExternalBetaReleaseResponse"];
  };
  "backgroundAssetVersionInternalBetaReleases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[backgroundAssetVersionInternalBetaReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetVersions]"?: Array<("createdDate" | "platforms" | "state" | "stateDetails" | "version" | "locale" | "backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile" | "backgroundAssetUploadFiles")>; "include"?: Array<("backgroundAssetVersion")>; }; };
    output: Schemas["BackgroundAssetVersionInternalBetaReleaseResponse"];
  };
  "backgroundAssetVersions_createInstance": {
    input: { body: Schemas["BackgroundAssetVersionCreateRequest"]; };
    output: Schemas["BackgroundAssetVersionResponse"];
  };
  "backgroundAssetVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[backgroundAssetVersions]"?: Array<("createdDate" | "platforms" | "state" | "stateDetails" | "version" | "locale" | "backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile" | "backgroundAssetUploadFiles")>; "fields[backgroundAssets]"?: Array<("archived" | "assetPackIdentifier" | "createdDate" | "usedBytes" | "app" | "versions" | "appStoreVersion" | "internalBetaVersion" | "externalBetaVersion")>; "fields[backgroundAssetVersionInternalBetaReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetVersionExternalBetaReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetVersionAppStoreReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetUploadFiles]"?: Array<("assetDeliveryState" | "assetToken" | "assetType" | "fileName" | "fileSize" | "sourceFileChecksum" | "sourceFileChecksums" | "uploadOperations")>; "include"?: Array<("backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile")>; }; };
    output: Schemas["BackgroundAssetVersionResponse"];
  };
  "backgroundAssets_createInstance": {
    input: { body: Schemas["BackgroundAssetCreateRequest"]; };
    output: Schemas["BackgroundAssetResponse"];
  };
  "backgroundAssets_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[backgroundAssets]"?: Array<("archived" | "assetPackIdentifier" | "createdDate" | "usedBytes" | "app" | "versions" | "appStoreVersion" | "internalBetaVersion" | "externalBetaVersion")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[backgroundAssetVersions]"?: Array<("createdDate" | "platforms" | "state" | "stateDetails" | "version" | "locale" | "backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile" | "backgroundAssetUploadFiles")>; "include"?: Array<("app" | "appStoreVersion" | "internalBetaVersion" | "externalBetaVersion")>; }; };
    output: Schemas["BackgroundAssetResponse"];
  };
  "backgroundAssets_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BackgroundAssetUpdateRequest"]; };
    output: Schemas["BackgroundAssetResponse"];
  };
  "betaAppClipInvocationLocalizations_createInstance": {
    input: { body: Schemas["BetaAppClipInvocationLocalizationCreateRequest"]; };
    output: Schemas["BetaAppClipInvocationLocalizationResponse"];
  };
  "betaAppClipInvocationLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BetaAppClipInvocationLocalizationUpdateRequest"]; };
    output: Schemas["BetaAppClipInvocationLocalizationResponse"];
  };
  "betaAppClipInvocationLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "betaAppClipInvocations_createInstance": {
    input: { body: Schemas["BetaAppClipInvocationCreateRequest"]; };
    output: Schemas["BetaAppClipInvocationResponse"];
  };
  "betaAppClipInvocations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaAppClipInvocations]"?: Array<("url" | "betaAppClipInvocationLocalizations")>; "fields[betaAppClipInvocationLocalizations]"?: Array<("title" | "locale")>; "include"?: Array<("betaAppClipInvocationLocalizations")>; "limit[betaAppClipInvocationLocalizations]"?: number; }; };
    output: Schemas["BetaAppClipInvocationResponse"];
  };
  "betaAppClipInvocations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BetaAppClipInvocationUpdateRequest"]; };
    output: Schemas["BetaAppClipInvocationResponse"];
  };
  "betaAppClipInvocations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "betaAppLocalizations_getCollection": {
    input: { query?: { "filter[locale]"?: Array<string>; "filter[app]"?: Array<string>; "fields[betaAppLocalizations]"?: Array<("feedbackEmail" | "marketingUrl" | "privacyPolicyUrl" | "tvOsPrivacyPolicy" | "description" | "locale" | "app")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("app")>; }; };
    output: Schemas["BetaAppLocalizationsResponse"];
  };
  "betaAppLocalizations_createInstance": {
    input: { body: Schemas["BetaAppLocalizationCreateRequest"]; };
    output: Schemas["BetaAppLocalizationResponse"];
  };
  "betaAppLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaAppLocalizations]"?: Array<("feedbackEmail" | "marketingUrl" | "privacyPolicyUrl" | "tvOsPrivacyPolicy" | "description" | "locale" | "app")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("app")>; }; };
    output: Schemas["BetaAppLocalizationResponse"];
  };
  "betaAppLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BetaAppLocalizationUpdateRequest"]; };
    output: Schemas["BetaAppLocalizationResponse"];
  };
  "betaAppLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "betaAppReviewDetails_getCollection": {
    input: { query: { "filter[app]": Array<string>; "fields[betaAppReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "app")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("app")>; }; };
    output: Schemas["BetaAppReviewDetailsResponse"];
  };
  "betaAppReviewDetails_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaAppReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "app")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("app")>; }; };
    output: Schemas["BetaAppReviewDetailResponse"];
  };
  "betaAppReviewDetails_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BetaAppReviewDetailUpdateRequest"]; };
    output: Schemas["BetaAppReviewDetailResponse"];
  };
  "betaAppReviewSubmissions_getCollection": {
    input: { query: { "filter[betaReviewState]"?: Array<("WAITING_FOR_REVIEW" | "IN_REVIEW" | "REJECTED" | "APPROVED")>; "filter[build]": Array<string>; "fields[betaAppReviewSubmissions]"?: Array<("betaReviewState" | "submittedDate" | "build")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "limit"?: number; "include"?: Array<("build")>; }; };
    output: Schemas["BetaAppReviewSubmissionsResponse"];
  };
  "betaAppReviewSubmissions_createInstance": {
    input: { body: Schemas["BetaAppReviewSubmissionCreateRequest"]; };
    output: Schemas["BetaAppReviewSubmissionResponse"];
  };
  "betaAppReviewSubmissions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaAppReviewSubmissions]"?: Array<("betaReviewState" | "submittedDate" | "build")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "include"?: Array<("build")>; }; };
    output: Schemas["BetaAppReviewSubmissionResponse"];
  };
  "betaBuildLocalizations_getCollection": {
    input: { query?: { "filter[locale]"?: Array<string>; "filter[build]"?: Array<string>; "fields[betaBuildLocalizations]"?: Array<("whatsNew" | "locale" | "build")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "limit"?: number; "include"?: Array<("build")>; }; };
    output: Schemas["BetaBuildLocalizationsResponse"];
  };
  "betaBuildLocalizations_createInstance": {
    input: { body: Schemas["BetaBuildLocalizationCreateRequest"]; };
    output: Schemas["BetaBuildLocalizationResponse"];
  };
  "betaBuildLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaBuildLocalizations]"?: Array<("whatsNew" | "locale" | "build")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "include"?: Array<("build")>; }; };
    output: Schemas["BetaBuildLocalizationResponse"];
  };
  "betaBuildLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BetaBuildLocalizationUpdateRequest"]; };
    output: Schemas["BetaBuildLocalizationResponse"];
  };
  "betaBuildLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "betaCrashLogs_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaCrashLogs]"?: Array<("logText")>; }; };
    output: Schemas["BetaCrashLogResponse"];
  };
  "betaFeedbackCrashSubmissions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaFeedbackCrashSubmissions]"?: Array<("createdDate" | "comment" | "email" | "deviceModel" | "osVersion" | "locale" | "timeZone" | "architecture" | "connectionType" | "pairedAppleWatch" | "appUptimeInMilliseconds" | "diskBytesAvailable" | "diskBytesTotal" | "batteryPercentage" | "screenWidthInPoints" | "screenHeightInPoints" | "appPlatform" | "devicePlatform" | "deviceFamily" | "buildBundleId" | "crashLog" | "build" | "tester")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "include"?: Array<("build" | "tester")>; }; };
    output: Schemas["BetaFeedbackCrashSubmissionResponse"];
  };
  "betaFeedbackCrashSubmissions_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "betaFeedbackScreenshotSubmissions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaFeedbackScreenshotSubmissions]"?: Array<("createdDate" | "comment" | "email" | "deviceModel" | "osVersion" | "locale" | "timeZone" | "architecture" | "connectionType" | "pairedAppleWatch" | "appUptimeInMilliseconds" | "diskBytesAvailable" | "diskBytesTotal" | "batteryPercentage" | "screenWidthInPoints" | "screenHeightInPoints" | "appPlatform" | "devicePlatform" | "deviceFamily" | "buildBundleId" | "screenshots" | "build" | "tester")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "include"?: Array<("build" | "tester")>; }; };
    output: Schemas["BetaFeedbackScreenshotSubmissionResponse"];
  };
  "betaFeedbackScreenshotSubmissions_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "betaGroups_getCollection": {
    input: { query?: { "filter[name]"?: Array<string>; "filter[isInternalGroup]"?: Array<string>; "filter[publicLinkEnabled]"?: Array<string>; "filter[publicLinkLimitEnabled]"?: Array<string>; "filter[publicLink]"?: Array<string>; "filter[app]"?: Array<string>; "filter[builds]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("name" | "-name" | "createdDate" | "-createdDate" | "publicLinkEnabled" | "-publicLinkEnabled" | "publicLinkLimit" | "-publicLinkLimit")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "fields[betaRecruitmentCriteria]"?: Array<("lastModifiedDate" | "deviceFamilyOsVersionFilters")>; "limit"?: number; "include"?: Array<("app" | "builds" | "betaTesters" | "betaRecruitmentCriteria")>; "limit[betaTesters]"?: number; "limit[builds]"?: number; }; };
    output: Schemas["BetaGroupsResponse"];
  };
  "betaGroups_createInstance": {
    input: { body: Schemas["BetaGroupCreateRequest"]; };
    output: Schemas["BetaGroupResponse"];
  };
  "betaGroups_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "fields[betaRecruitmentCriteria]"?: Array<("lastModifiedDate" | "deviceFamilyOsVersionFilters")>; "include"?: Array<("app" | "builds" | "betaTesters" | "betaRecruitmentCriteria")>; "limit[betaTesters]"?: number; "limit[builds]"?: number; }; };
    output: Schemas["BetaGroupResponse"];
  };
  "betaGroups_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BetaGroupUpdateRequest"]; };
    output: Schemas["BetaGroupResponse"];
  };
  "betaGroups_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "betaLicenseAgreements_getCollection": {
    input: { query?: { "filter[app]"?: Array<string>; "fields[betaLicenseAgreements]"?: Array<("agreementText" | "app")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("app")>; }; };
    output: Schemas["BetaLicenseAgreementsResponse"];
  };
  "betaLicenseAgreements_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaLicenseAgreements]"?: Array<("agreementText" | "app")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("app")>; }; };
    output: Schemas["BetaLicenseAgreementResponse"];
  };
  "betaLicenseAgreements_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BetaLicenseAgreementUpdateRequest"]; };
    output: Schemas["BetaLicenseAgreementResponse"];
  };
  "betaRecruitmentCriteria_createInstance": {
    input: { body: Schemas["BetaRecruitmentCriterionCreateRequest"]; };
    output: Schemas["BetaRecruitmentCriterionResponse"];
  };
  "betaRecruitmentCriteria_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BetaRecruitmentCriterionUpdateRequest"]; };
    output: Schemas["BetaRecruitmentCriterionResponse"];
  };
  "betaRecruitmentCriteria_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "betaRecruitmentCriterionOptions_getCollection": {
    input: { query?: { "fields[betaRecruitmentCriterionOptions]"?: Array<("deviceFamilyOsVersions")>; "limit"?: number; }; };
    output: Schemas["BetaRecruitmentCriterionOptionsResponse"];
  };
  "betaTesterInvitations_createInstance": {
    input: { body: Schemas["BetaTesterInvitationCreateRequest"]; };
    output: Schemas["BetaTesterInvitationResponse"];
  };
  "betaTesters_getCollection": {
    input: { query?: { "filter[firstName]"?: Array<string>; "filter[lastName]"?: Array<string>; "filter[email]"?: Array<string>; "filter[inviteType]"?: Array<("EMAIL" | "PUBLIC_LINK")>; "filter[apps]"?: Array<string>; "filter[betaGroups]"?: Array<string>; "filter[builds]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("firstName" | "-firstName" | "lastName" | "-lastName" | "email" | "-email" | "inviteType" | "-inviteType" | "state" | "-state")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "limit"?: number; "include"?: Array<("apps" | "betaGroups" | "builds")>; "limit[apps]"?: number; "limit[betaGroups]"?: number; "limit[builds]"?: number; }; };
    output: Schemas["BetaTestersResponse"];
  };
  "betaTesters_createInstance": {
    input: { body: Schemas["BetaTesterCreateRequest"]; };
    output: Schemas["BetaTesterResponse"];
  };
  "betaTesters_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "include"?: Array<("apps" | "betaGroups" | "builds")>; "limit[apps]"?: number; "limit[betaGroups]"?: number; "limit[builds]"?: number; }; };
    output: Schemas["BetaTesterResponse"];
  };
  "betaTesters_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "buildBetaDetails_getCollection": {
    input: { query?: { "filter[build]"?: Array<string>; "filter[id]"?: Array<string>; "fields[buildBetaDetails]"?: Array<("autoNotifyEnabled" | "internalBuildState" | "externalBuildState" | "build")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "limit"?: number; "include"?: Array<("build")>; }; };
    output: Schemas["BuildBetaDetailsResponse"];
  };
  "buildBetaDetails_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[buildBetaDetails]"?: Array<("autoNotifyEnabled" | "internalBuildState" | "externalBuildState" | "build")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "include"?: Array<("build")>; }; };
    output: Schemas["BuildBetaDetailResponse"];
  };
  "buildBetaDetails_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BuildBetaDetailUpdateRequest"]; };
    output: Schemas["BuildBetaDetailResponse"];
  };
  "buildBetaNotifications_createInstance": {
    input: { body: Schemas["BuildBetaNotificationCreateRequest"]; };
    output: Schemas["BuildBetaNotificationResponse"];
  };
  "buildUploadFiles_createInstance": {
    input: { body: Schemas["BuildUploadFileCreateRequest"]; };
    output: Schemas["BuildUploadFileResponse"];
  };
  "buildUploadFiles_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[buildUploadFiles]"?: Array<("assetDeliveryState" | "assetToken" | "assetType" | "fileName" | "fileSize" | "sourceFileChecksums" | "uploadOperations" | "uti")>; }; };
    output: Schemas["BuildUploadFileResponse"];
  };
  "buildUploadFiles_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BuildUploadFileUpdateRequest"]; };
    output: Schemas["BuildUploadFileResponse"];
  };
  "buildUploads_createInstance": {
    input: { body: Schemas["BuildUploadCreateRequest"]; };
    output: Schemas["BuildUploadResponse"];
  };
  "buildUploads_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[buildUploads]"?: Array<("cfBundleShortVersionString" | "cfBundleVersion" | "createdDate" | "state" | "platform" | "uploadedDate" | "build" | "assetFile" | "assetDescriptionFile" | "assetSpiFile" | "buildUploadFiles")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[buildUploadFiles]"?: Array<("assetDeliveryState" | "assetToken" | "assetType" | "fileName" | "fileSize" | "sourceFileChecksums" | "uploadOperations" | "uti")>; "include"?: Array<("build" | "assetFile" | "assetDescriptionFile" | "assetSpiFile")>; }; };
    output: Schemas["BuildUploadResponse"];
  };
  "buildUploads_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "builds_getCollection": {
    input: { query?: { "filter[version]"?: Array<string>; "filter[expired]"?: Array<string>; "filter[processingState]"?: Array<("PROCESSING" | "FAILED" | "INVALID" | "VALID")>; "filter[betaAppReviewSubmission.betaReviewState]"?: Array<("WAITING_FOR_REVIEW" | "IN_REVIEW" | "REJECTED" | "APPROVED")>; "filter[usesNonExemptEncryption]"?: Array<string>; "filter[preReleaseVersion.version]"?: Array<string>; "filter[preReleaseVersion.platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[buildAudienceType]"?: Array<("INTERNAL_ONLY" | "APP_STORE_ELIGIBLE")>; "filter[preReleaseVersion]"?: Array<string>; "filter[app]"?: Array<string>; "filter[betaGroups]"?: Array<string>; "filter[appStoreVersion]"?: Array<string>; "filter[id]"?: Array<string>; "exists[usesNonExemptEncryption]"?: boolean; "sort"?: Array<("version" | "-version" | "uploadedDate" | "-uploadedDate" | "preReleaseVersion" | "-preReleaseVersion")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[betaBuildLocalizations]"?: Array<("whatsNew" | "locale" | "build")>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[betaAppReviewSubmissions]"?: Array<("betaReviewState" | "submittedDate" | "build")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[buildBetaDetails]"?: Array<("autoNotifyEnabled" | "internalBuildState" | "externalBuildState" | "build")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[buildIcons]"?: Array<("iconAsset" | "iconType" | "masked" | "name")>; "fields[buildBundles]"?: Array<("bundleId" | "bundleType" | "sdkBuild" | "platformBuild" | "fileName" | "hasSirikit" | "hasOnDemandResources" | "hasPrerenderedIcon" | "usesLocationServices" | "isIosBuildMacAppStoreCompatible" | "includesSymbols" | "dSYMUrl" | "supportedArchitectures" | "requiredCapabilities" | "deviceProtocols" | "locales" | "entitlements" | "baDownloadAllowance" | "baMaxInstallSize" | "minimumOsVersion" | "appClipDomainCacheStatus" | "appClipDomainDebugStatus" | "betaAppClipInvocations" | "buildBundleFileSizes")>; "fields[buildUploads]"?: Array<("cfBundleShortVersionString" | "cfBundleVersion" | "createdDate" | "state" | "platform" | "uploadedDate" | "build" | "assetFile" | "assetDescriptionFile" | "assetSpiFile" | "buildUploadFiles")>; "limit"?: number; "include"?: Array<("preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload")>; "limit[betaBuildLocalizations]"?: number; "limit[betaGroups]"?: number; "limit[buildBundles]"?: number; "limit[icons]"?: number; "limit[individualTesters]"?: number; }; };
    output: Schemas["BuildsResponse"];
  };
  "builds_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[betaBuildLocalizations]"?: Array<("whatsNew" | "locale" | "build")>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[betaAppReviewSubmissions]"?: Array<("betaReviewState" | "submittedDate" | "build")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[buildBetaDetails]"?: Array<("autoNotifyEnabled" | "internalBuildState" | "externalBuildState" | "build")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[buildIcons]"?: Array<("iconAsset" | "iconType" | "masked" | "name")>; "fields[buildBundles]"?: Array<("bundleId" | "bundleType" | "sdkBuild" | "platformBuild" | "fileName" | "hasSirikit" | "hasOnDemandResources" | "hasPrerenderedIcon" | "usesLocationServices" | "isIosBuildMacAppStoreCompatible" | "includesSymbols" | "dSYMUrl" | "supportedArchitectures" | "requiredCapabilities" | "deviceProtocols" | "locales" | "entitlements" | "baDownloadAllowance" | "baMaxInstallSize" | "minimumOsVersion" | "appClipDomainCacheStatus" | "appClipDomainDebugStatus" | "betaAppClipInvocations" | "buildBundleFileSizes")>; "fields[buildUploads]"?: Array<("cfBundleShortVersionString" | "cfBundleVersion" | "createdDate" | "state" | "platform" | "uploadedDate" | "build" | "assetFile" | "assetDescriptionFile" | "assetSpiFile" | "buildUploadFiles")>; "include"?: Array<("preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload")>; "limit[betaBuildLocalizations]"?: number; "limit[betaGroups]"?: number; "limit[buildBundles]"?: number; "limit[icons]"?: number; "limit[individualTesters]"?: number; }; };
    output: Schemas["BuildResponse"];
  };
  "builds_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BuildUpdateRequest"]; };
    output: Schemas["BuildResponse"];
  };
  "bundleIdCapabilities_createInstance": {
    input: { body: Schemas["BundleIdCapabilityCreateRequest"]; };
    output: Schemas["BundleIdCapabilityResponse"];
  };
  "bundleIdCapabilities_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BundleIdCapabilityUpdateRequest"]; };
    output: Schemas["BundleIdCapabilityResponse"];
  };
  "bundleIdCapabilities_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "bundleIds_getCollection": {
    input: { query?: { "filter[name]"?: Array<string>; "filter[platform]"?: Array<("IOS" | "MAC_OS" | "UNIVERSAL")>; "filter[identifier]"?: Array<string>; "filter[seedId]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("name" | "-name" | "platform" | "-platform" | "identifier" | "-identifier" | "seedId" | "-seedId" | "id" | "-id")>; "fields[bundleIds]"?: Array<("name" | "platform" | "identifier" | "seedId" | "profiles" | "bundleIdCapabilities" | "app")>; "fields[profiles]"?: Array<("name" | "platform" | "profileType" | "profileState" | "profileContent" | "uuid" | "createdDate" | "expirationDate" | "bundleId" | "devices" | "certificates")>; "fields[bundleIdCapabilities]"?: Array<("capabilityType" | "settings")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("profiles" | "bundleIdCapabilities" | "app")>; "limit[bundleIdCapabilities]"?: number; "limit[profiles]"?: number; }; };
    output: Schemas["BundleIdsResponse"];
  };
  "bundleIds_createInstance": {
    input: { body: Schemas["BundleIdCreateRequest"]; };
    output: Schemas["BundleIdResponse"];
  };
  "bundleIds_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[bundleIds]"?: Array<("name" | "platform" | "identifier" | "seedId" | "profiles" | "bundleIdCapabilities" | "app")>; "fields[profiles]"?: Array<("name" | "platform" | "profileType" | "profileState" | "profileContent" | "uuid" | "createdDate" | "expirationDate" | "bundleId" | "devices" | "certificates")>; "fields[bundleIdCapabilities]"?: Array<("capabilityType" | "settings")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("profiles" | "bundleIdCapabilities" | "app")>; "limit[bundleIdCapabilities]"?: number; "limit[profiles]"?: number; }; };
    output: Schemas["BundleIdResponse"];
  };
  "bundleIds_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["BundleIdUpdateRequest"]; };
    output: Schemas["BundleIdResponse"];
  };
  "bundleIds_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "certificates_getCollection": {
    input: { query?: { "filter[displayName]"?: Array<string>; "filter[certificateType]"?: Array<("APPLE_PAY" | "APPLE_PAY_MERCHANT_IDENTITY" | "APPLE_PAY_PSP_IDENTITY" | "APPLE_PAY_RSA" | "DEVELOPER_ID_KEXT" | "DEVELOPER_ID_KEXT_G2" | "DEVELOPER_ID_APPLICATION" | "DEVELOPER_ID_APPLICATION_G2" | "DEVELOPMENT" | "DISTRIBUTION" | "IDENTITY_ACCESS" | "IOS_DEVELOPMENT" | "IOS_DISTRIBUTION" | "MAC_APP_DISTRIBUTION" | "MAC_INSTALLER_DISTRIBUTION" | "MAC_APP_DEVELOPMENT" | "PASS_TYPE_ID" | "PASS_TYPE_ID_WITH_NFC")>; "filter[serialNumber]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("displayName" | "-displayName" | "certificateType" | "-certificateType" | "serialNumber" | "-serialNumber" | "id" | "-id")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "fields[passTypeIds]"?: Array<("name" | "identifier" | "certificates")>; "limit"?: number; "include"?: Array<("passTypeId")>; }; };
    output: Schemas["CertificatesResponse"];
  };
  "certificates_createInstance": {
    input: { body: Schemas["CertificateCreateRequest"]; };
    output: Schemas["CertificateResponse"];
  };
  "certificates_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "fields[passTypeIds]"?: Array<("name" | "identifier" | "certificates")>; "include"?: Array<("passTypeId")>; }; };
    output: Schemas["CertificateResponse"];
  };
  "certificates_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["CertificateUpdateRequest"]; };
    output: Schemas["CertificateResponse"];
  };
  "certificates_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "ciArtifacts_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciArtifacts]"?: Array<("fileType" | "fileName" | "fileSize" | "downloadUrl")>; }; };
    output: Schemas["CiArtifactResponse"];
  };
  "ciBuildActions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciBuildActions]"?: Array<("name" | "actionType" | "startedDate" | "finishedDate" | "issueCounts" | "executionProgress" | "completionStatus" | "isRequiredToPass" | "buildRun" | "artifacts" | "issues" | "testResults")>; "fields[ciBuildRuns]"?: Array<("number" | "createdDate" | "startedDate" | "finishedDate" | "sourceCommit" | "destinationCommit" | "isPullRequestBuild" | "issueCounts" | "executionProgress" | "completionStatus" | "startReason" | "cancelReason" | "builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "actions" | "pullRequest")>; "include"?: Array<("buildRun")>; }; };
    output: Schemas["CiBuildActionResponse"];
  };
  "ciBuildRuns_createInstance": {
    input: { body: Schemas["CiBuildRunCreateRequest"]; };
    output: Schemas["CiBuildRunResponse"];
  };
  "ciBuildRuns_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciBuildRuns]"?: Array<("number" | "createdDate" | "startedDate" | "finishedDate" | "sourceCommit" | "destinationCommit" | "isPullRequestBuild" | "issueCounts" | "executionProgress" | "completionStatus" | "startReason" | "cancelReason" | "builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "actions" | "pullRequest")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[ciWorkflows]"?: Array<("name" | "description" | "branchStartCondition" | "tagStartCondition" | "pullRequestStartCondition" | "scheduledStartCondition" | "manualBranchStartCondition" | "manualTagStartCondition" | "manualPullRequestStartCondition" | "actions" | "isEnabled" | "isLockedForEditing" | "clean" | "containerFilePath" | "lastModifiedDate" | "product" | "repository" | "xcodeVersion" | "macOsVersion" | "buildRuns")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "fields[scmPullRequests]"?: Array<("title" | "number" | "webUrl" | "sourceRepositoryOwner" | "sourceRepositoryName" | "sourceBranchName" | "destinationRepositoryOwner" | "destinationRepositoryName" | "destinationBranchName" | "isClosed" | "isCrossRepository" | "repository")>; "include"?: Array<("builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "pullRequest")>; "limit[builds]"?: number; }; };
    output: Schemas["CiBuildRunResponse"];
  };
  "ciIssues_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciIssues]"?: Array<("issueType" | "message" | "fileSource" | "category")>; }; };
    output: Schemas["CiIssueResponse"];
  };
  "ciMacOsVersions_getCollection": {
    input: { query?: { "fields[ciMacOsVersions]"?: Array<("version" | "name" | "xcodeVersions")>; "fields[ciXcodeVersions]"?: Array<("version" | "name" | "testDestinations" | "macOsVersions")>; "limit"?: number; "include"?: Array<("xcodeVersions")>; "limit[xcodeVersions]"?: number; }; };
    output: Schemas["CiMacOsVersionsResponse"];
  };
  "ciMacOsVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciMacOsVersions]"?: Array<("version" | "name" | "xcodeVersions")>; "fields[ciXcodeVersions]"?: Array<("version" | "name" | "testDestinations" | "macOsVersions")>; "include"?: Array<("xcodeVersions")>; "limit[xcodeVersions]"?: number; }; };
    output: Schemas["CiMacOsVersionResponse"];
  };
  "ciProducts_getCollection": {
    input: { query?: { "filter[productType]"?: Array<("APP" | "FRAMEWORK")>; "filter[app]"?: Array<string>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[bundleIds]"?: Array<("name" | "platform" | "identifier" | "seedId" | "profiles" | "bundleIdCapabilities" | "app")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "limit"?: number; "include"?: Array<("app" | "bundleId" | "primaryRepositories")>; "limit[primaryRepositories]"?: number; }; };
    output: Schemas["CiProductsResponse"];
  };
  "ciProducts_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[bundleIds]"?: Array<("name" | "platform" | "identifier" | "seedId" | "profiles" | "bundleIdCapabilities" | "app")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "include"?: Array<("app" | "bundleId" | "primaryRepositories")>; "limit[primaryRepositories]"?: number; }; };
    output: Schemas["CiProductResponse"];
  };
  "ciProducts_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "ciTestResults_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciTestResults]"?: Array<("className" | "name" | "status" | "fileSource" | "message" | "destinationTestResults")>; }; };
    output: Schemas["CiTestResultResponse"];
  };
  "ciWorkflows_createInstance": {
    input: { body: Schemas["CiWorkflowCreateRequest"]; };
    output: Schemas["CiWorkflowResponse"];
  };
  "ciWorkflows_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciWorkflows]"?: Array<("name" | "description" | "branchStartCondition" | "tagStartCondition" | "pullRequestStartCondition" | "scheduledStartCondition" | "manualBranchStartCondition" | "manualTagStartCondition" | "manualPullRequestStartCondition" | "actions" | "isEnabled" | "isLockedForEditing" | "clean" | "containerFilePath" | "lastModifiedDate" | "product" | "repository" | "xcodeVersion" | "macOsVersion" | "buildRuns")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "fields[ciXcodeVersions]"?: Array<("version" | "name" | "testDestinations" | "macOsVersions")>; "fields[ciMacOsVersions]"?: Array<("version" | "name" | "xcodeVersions")>; "include"?: Array<("product" | "repository" | "xcodeVersion" | "macOsVersion")>; }; };
    output: Schemas["CiWorkflowResponse"];
  };
  "ciWorkflows_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["CiWorkflowUpdateRequest"]; };
    output: Schemas["CiWorkflowResponse"];
  };
  "ciWorkflows_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "ciXcodeVersions_getCollection": {
    input: { query?: { "fields[ciXcodeVersions]"?: Array<("version" | "name" | "testDestinations" | "macOsVersions")>; "fields[ciMacOsVersions]"?: Array<("version" | "name" | "xcodeVersions")>; "limit"?: number; "include"?: Array<("macOsVersions")>; "limit[macOsVersions]"?: number; }; };
    output: Schemas["CiXcodeVersionsResponse"];
  };
  "ciXcodeVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[ciXcodeVersions]"?: Array<("version" | "name" | "testDestinations" | "macOsVersions")>; "fields[ciMacOsVersions]"?: Array<("version" | "name" | "xcodeVersions")>; "include"?: Array<("macOsVersions")>; "limit[macOsVersions]"?: number; }; };
    output: Schemas["CiXcodeVersionResponse"];
  };
  "customerReviewResponses_createInstance": {
    input: { body: Schemas["CustomerReviewResponseV1CreateRequest"]; };
    output: Schemas["CustomerReviewResponseV1Response"];
  };
  "customerReviewResponses_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[customerReviewResponses]"?: Array<("responseBody" | "lastModifiedDate" | "state" | "review")>; "fields[customerReviews]"?: Array<("rating" | "title" | "body" | "reviewerNickname" | "createdDate" | "territory" | "response" | "reviewTerritory")>; "include"?: Array<("review")>; }; };
    output: Schemas["CustomerReviewResponseV1Response"];
  };
  "customerReviewResponses_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "customerReviews_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[customerReviews]"?: Array<("rating" | "title" | "body" | "reviewerNickname" | "createdDate" | "territory" | "response" | "reviewTerritory")>; "fields[customerReviewResponses]"?: Array<("responseBody" | "lastModifiedDate" | "state" | "review")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("response" | "reviewTerritory")>; }; };
    output: Schemas["CustomerReviewResponse"];
  };
  "devices_getCollection": {
    input: { query?: { "filter[name]"?: Array<string>; "filter[platform]"?: Array<("IOS" | "MAC_OS" | "UNIVERSAL")>; "filter[udid]"?: Array<string>; "filter[status]"?: Array<("ENABLED" | "DISABLED")>; "filter[id]"?: Array<string>; "sort"?: Array<("name" | "-name" | "platform" | "-platform" | "udid" | "-udid" | "status" | "-status" | "id" | "-id")>; "fields[devices]"?: Array<("name" | "platform" | "udid" | "deviceClass" | "status" | "model" | "addedDate")>; "limit"?: number; }; };
    output: Schemas["DevicesResponse"];
  };
  "devices_createInstance": {
    input: { body: Schemas["DeviceCreateRequest"]; };
    output: Schemas["DeviceResponse"];
  };
  "devices_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[devices]"?: Array<("name" | "platform" | "udid" | "deviceClass" | "status" | "model" | "addedDate")>; }; };
    output: Schemas["DeviceResponse"];
  };
  "devices_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["DeviceUpdateRequest"]; };
    output: Schemas["DeviceResponse"];
  };
  "endAppAvailabilityPreOrders_createInstance": {
    input: { body: Schemas["EndAppAvailabilityPreOrderCreateRequest"]; };
    output: Schemas["EndAppAvailabilityPreOrderResponse"];
  };
  "endUserLicenseAgreements_createInstance": {
    input: { body: Schemas["EndUserLicenseAgreementCreateRequest"]; };
    output: Schemas["EndUserLicenseAgreementResponse"];
  };
  "endUserLicenseAgreements_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[endUserLicenseAgreements]"?: Array<("agreementText" | "app" | "territories")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("app" | "territories")>; "limit[territories]"?: number; }; };
    output: Schemas["EndUserLicenseAgreementResponse"];
  };
  "endUserLicenseAgreements_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["EndUserLicenseAgreementUpdateRequest"]; };
    output: Schemas["EndUserLicenseAgreementResponse"];
  };
  "endUserLicenseAgreements_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "financeReports_getCollection": {
    input: { query: { "filter[vendorNumber]": Array<string>; "filter[reportType]": Array<("FINANCIAL" | "FINANCE_DETAIL")>; "filter[regionCode]": Array<string>; "filter[reportDate]": Array<string>; }; };
    output: Schemas["gzip"];
  };
  "gameCenterAchievementImages_createInstance": {
    input: { body: Schemas["GameCenterAchievementImageCreateRequest"]; };
    output: Schemas["GameCenterAchievementImageResponse"];
  };
  "gameCenterAchievementImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterAchievementLocalization")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "include"?: Array<("gameCenterAchievementLocalization")>; }; };
    output: Schemas["GameCenterAchievementImageResponse"];
  };
  "gameCenterAchievementImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementImageUpdateRequest"]; };
    output: Schemas["GameCenterAchievementImageResponse"];
  };
  "gameCenterAchievementImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterAchievementImagesV2_createInstance": {
    input: { body: Schemas["GameCenterAchievementImageV2CreateRequest"]; };
    output: Schemas["GameCenterAchievementImageV2Response"];
  };
  "gameCenterAchievementImagesV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "version" | "image")>; "include"?: Array<("localization")>; }; };
    output: Schemas["GameCenterAchievementImageV2Response"];
  };
  "gameCenterAchievementImagesV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementImageV2UpdateRequest"]; };
    output: Schemas["GameCenterAchievementImageV2Response"];
  };
  "gameCenterAchievementImagesV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterAchievementLocalizationsV2_createInstance": {
    input: { body: Schemas["GameCenterAchievementLocalizationV2CreateRequest"]; };
    output: Schemas["GameCenterAchievementLocalizationV2Response"];
  };
  "gameCenterAchievementLocalizationsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "version" | "image")>; "fields[gameCenterAchievementVersions]"?: Array<("version" | "state" | "achievement" | "localizations")>; "fields[gameCenterAchievementImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterAchievementLocalizationV2Response"];
  };
  "gameCenterAchievementLocalizationsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementLocalizationV2UpdateRequest"]; };
    output: Schemas["GameCenterAchievementLocalizationV2Response"];
  };
  "gameCenterAchievementLocalizationsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterAchievementLocalizations_createInstance": {
    input: { body: Schemas["GameCenterAchievementLocalizationCreateRequest"]; };
    output: Schemas["GameCenterAchievementLocalizationResponse"];
  };
  "gameCenterAchievementLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "fields[gameCenterAchievementImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterAchievementLocalization")>; "include"?: Array<("gameCenterAchievement" | "gameCenterAchievementImage")>; }; };
    output: Schemas["GameCenterAchievementLocalizationResponse"];
  };
  "gameCenterAchievementLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementLocalizationUpdateRequest"]; };
    output: Schemas["GameCenterAchievementLocalizationResponse"];
  };
  "gameCenterAchievementLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterAchievementReleases_createInstance": {
    input: { body: Schemas["GameCenterAchievementReleaseCreateRequest"]; };
    output: Schemas["GameCenterAchievementReleaseResponse"];
  };
  "gameCenterAchievementReleases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "include"?: Array<("gameCenterDetail" | "gameCenterAchievement")>; }; };
    output: Schemas["GameCenterAchievementReleaseResponse"];
  };
  "gameCenterAchievementReleases_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterAchievementVersionsV2_createInstance": {
    input: { body: Schemas["GameCenterAchievementVersionV2CreateRequest"]; };
    output: Schemas["GameCenterAchievementVersionV2Response"];
  };
  "gameCenterAchievementVersionsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementVersions]"?: Array<("version" | "state" | "achievement" | "localizations")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "activity" | "versions")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "version" | "image")>; "include"?: Array<("achievement" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["GameCenterAchievementVersionV2Response"];
  };
  "gameCenterAchievementsV2_createInstance": {
    input: { body: Schemas["GameCenterAchievementV2CreateRequest"]; };
    output: Schemas["GameCenterAchievementV2Response"];
  };
  "gameCenterAchievementsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "activity" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterAchievementVersions]"?: Array<("version" | "state" | "achievement" | "localizations")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "activity" | "versions")>; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterAchievementV2Response"];
  };
  "gameCenterAchievementsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementV2UpdateRequest"]; };
    output: Schemas["GameCenterAchievementV2Response"];
  };
  "gameCenterAchievementsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterAchievements_createInstance": {
    input: { body: Schemas["GameCenterAchievementCreateRequest"]; };
    output: Schemas["GameCenterAchievementResponse"];
  };
  "gameCenterAchievements_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterAchievementResponse"];
  };
  "gameCenterAchievements_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementUpdateRequest"]; };
    output: Schemas["GameCenterAchievementResponse"];
  };
  "gameCenterAchievements_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterActivities_createInstance": {
    input: { body: Schemas["GameCenterActivityCreateRequest"]; };
    output: Schemas["GameCenterActivityResponse"];
  };
  "gameCenterActivities_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "limit[achievements]"?: number; "limit[achievementsV2]"?: number; "limit[leaderboards]"?: number; "limit[leaderboardsV2]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterActivityResponse"];
  };
  "gameCenterActivities_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityUpdateRequest"]; };
    output: Schemas["GameCenterActivityResponse"];
  };
  "gameCenterActivities_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterActivityImages_createInstance": {
    input: { body: Schemas["GameCenterActivityImageCreateRequest"]; };
    output: Schemas["GameCenterActivityImageResponse"];
  };
  "gameCenterActivityImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["GameCenterActivityImageResponse"];
  };
  "gameCenterActivityImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityImageUpdateRequest"]; };
    output: Schemas["GameCenterActivityImageResponse"];
  };
  "gameCenterActivityImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterActivityLocalizations_createInstance": {
    input: { body: Schemas["GameCenterActivityLocalizationCreateRequest"]; };
    output: Schemas["GameCenterActivityLocalizationResponse"];
  };
  "gameCenterActivityLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityLocalizations]"?: Array<("locale" | "name" | "description" | "version" | "image")>; "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "fields[gameCenterActivityImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterActivityLocalizationResponse"];
  };
  "gameCenterActivityLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityLocalizationUpdateRequest"]; };
    output: Schemas["GameCenterActivityLocalizationResponse"];
  };
  "gameCenterActivityLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterActivityVersionReleases_createInstance": {
    input: { body: Schemas["GameCenterActivityVersionReleaseCreateRequest"]; };
    output: Schemas["GameCenterActivityVersionReleaseResponse"];
  };
  "gameCenterActivityVersionReleases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityVersionReleases]"?: Array<("version")>; "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "include"?: Array<("version")>; }; };
    output: Schemas["GameCenterActivityVersionReleaseResponse"];
  };
  "gameCenterActivityVersionReleases_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterActivityVersions_createInstance": {
    input: { body: Schemas["GameCenterActivityVersionCreateRequest"]; };
    output: Schemas["GameCenterActivityVersionResponse"];
  };
  "gameCenterActivityVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterActivityLocalizations]"?: Array<("locale" | "name" | "description" | "version" | "image")>; "fields[gameCenterActivityImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "fields[gameCenterActivityVersionReleases]"?: Array<("version")>; "include"?: Array<("activity" | "localizations" | "defaultImage" | "releases")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterActivityVersionResponse"];
  };
  "gameCenterActivityVersions_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityVersionUpdateRequest"]; };
    output: Schemas["GameCenterActivityVersionResponse"];
  };
  "gameCenterAppVersions_createInstance": {
    input: { body: Schemas["GameCenterAppVersionCreateRequest"]; };
    output: Schemas["GameCenterAppVersionResponse"];
  };
  "gameCenterAppVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "include"?: Array<("compatibilityVersions" | "appStoreVersion")>; "limit[compatibilityVersions]"?: number; }; };
    output: Schemas["GameCenterAppVersionResponse"];
  };
  "gameCenterAppVersions_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAppVersionUpdateRequest"]; };
    output: Schemas["GameCenterAppVersionResponse"];
  };
  "gameCenterChallengeImages_createInstance": {
    input: { body: Schemas["GameCenterChallengeImageCreateRequest"]; };
    output: Schemas["GameCenterChallengeImageResponse"];
  };
  "gameCenterChallengeImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["GameCenterChallengeImageResponse"];
  };
  "gameCenterChallengeImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterChallengeImageUpdateRequest"]; };
    output: Schemas["GameCenterChallengeImageResponse"];
  };
  "gameCenterChallengeImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterChallengeLocalizations_createInstance": {
    input: { body: Schemas["GameCenterChallengeLocalizationCreateRequest"]; };
    output: Schemas["GameCenterChallengeLocalizationResponse"];
  };
  "gameCenterChallengeLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeLocalizations]"?: Array<("locale" | "name" | "description" | "version" | "image")>; "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "fields[gameCenterChallengeImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterChallengeLocalizationResponse"];
  };
  "gameCenterChallengeLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterChallengeLocalizationUpdateRequest"]; };
    output: Schemas["GameCenterChallengeLocalizationResponse"];
  };
  "gameCenterChallengeLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterChallengeVersionReleases_createInstance": {
    input: { body: Schemas["GameCenterChallengeVersionReleaseCreateRequest"]; };
    output: Schemas["GameCenterChallengeVersionReleaseResponse"];
  };
  "gameCenterChallengeVersionReleases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeVersionReleases]"?: Array<("version")>; "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "include"?: Array<("version")>; }; };
    output: Schemas["GameCenterChallengeVersionReleaseResponse"];
  };
  "gameCenterChallengeVersionReleases_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterChallengeVersions_createInstance": {
    input: { body: Schemas["GameCenterChallengeVersionCreateRequest"]; };
    output: Schemas["GameCenterChallengeVersionResponse"];
  };
  "gameCenterChallengeVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterChallengeLocalizations]"?: Array<("locale" | "name" | "description" | "version" | "image")>; "fields[gameCenterChallengeVersionReleases]"?: Array<("version")>; "fields[gameCenterChallengeImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "include"?: Array<("challenge" | "localizations" | "releases" | "defaultImage")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterChallengeVersionResponse"];
  };
  "gameCenterChallenges_createInstance": {
    input: { body: Schemas["GameCenterChallengeCreateRequest"]; };
    output: Schemas["GameCenterChallengeResponse"];
  };
  "gameCenterChallenges_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterChallengeResponse"];
  };
  "gameCenterChallenges_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterChallengeUpdateRequest"]; };
    output: Schemas["GameCenterChallengeResponse"];
  };
  "gameCenterChallenges_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterDetailPlayers_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailPlayerUpdateRequest"]; };
    output: Schemas["GameCenterDetailPlayerResponse"];
  };
  "gameCenterDetails_createInstance": {
    input: { body: Schemas["GameCenterDetailCreateRequest"]; };
    output: Schemas["GameCenterDetailResponse"];
  };
  "gameCenterDetails_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases" | "versions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterActivityVersionReleases]"?: Array<("version")>; "fields[gameCenterChallengeVersionReleases]"?: Array<("version")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "include"?: Array<("app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "challengesMinimumPlatformVersions")>; "limit[achievementReleases]"?: number; "limit[activityReleases]"?: number; "limit[challengeReleases]"?: number; "limit[challengesMinimumPlatformVersions]"?: number; "limit[gameCenterAchievements]"?: number; "limit[gameCenterAchievementsV2]"?: number; "limit[gameCenterActivities]"?: number; "limit[gameCenterAppVersions]"?: number; "limit[gameCenterChallenges]"?: number; "limit[gameCenterLeaderboardSets]"?: number; "limit[gameCenterLeaderboardSetsV2]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[gameCenterLeaderboardsV2]"?: number; "limit[leaderboardReleases]"?: number; "limit[leaderboardSetReleases]"?: number; }; };
    output: Schemas["GameCenterDetailResponse"];
  };
  "gameCenterDetails_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailUpdateRequest"]; };
    output: Schemas["GameCenterDetailResponse"];
  };
  "gameCenterGroups_getCollection": {
    input: { query?: { "filter[gameCenterDetails]"?: Array<string>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases" | "versions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "limit"?: number; "include"?: Array<("gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "limit[gameCenterAchievements]"?: number; "limit[gameCenterAchievementsV2]"?: number; "limit[gameCenterActivities]"?: number; "limit[gameCenterChallenges]"?: number; "limit[gameCenterDetails]"?: number; "limit[gameCenterLeaderboardSets]"?: number; "limit[gameCenterLeaderboardSetsV2]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[gameCenterLeaderboardsV2]"?: number; }; };
    output: Schemas["GameCenterGroupsResponse"];
  };
  "gameCenterGroups_createInstance": {
    input: { body: Schemas["GameCenterGroupCreateRequest"]; };
    output: Schemas["GameCenterGroupResponse"];
  };
  "gameCenterGroups_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases" | "versions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "include"?: Array<("gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "limit[gameCenterAchievements]"?: number; "limit[gameCenterAchievementsV2]"?: number; "limit[gameCenterActivities]"?: number; "limit[gameCenterChallenges]"?: number; "limit[gameCenterDetails]"?: number; "limit[gameCenterLeaderboardSets]"?: number; "limit[gameCenterLeaderboardSetsV2]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[gameCenterLeaderboardsV2]"?: number; }; };
    output: Schemas["GameCenterGroupResponse"];
  };
  "gameCenterGroups_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterGroupUpdateRequest"]; };
    output: Schemas["GameCenterGroupResponse"];
  };
  "gameCenterGroups_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardEntrySubmissions_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardEntrySubmissionCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardEntrySubmissionResponse"];
  };
  "gameCenterLeaderboardImages_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardImageCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardImageResponse"];
  };
  "gameCenterLeaderboardImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterLeaderboardLocalization")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "include"?: Array<("gameCenterLeaderboardLocalization")>; }; };
    output: Schemas["GameCenterLeaderboardImageResponse"];
  };
  "gameCenterLeaderboardImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardImageUpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardImageResponse"];
  };
  "gameCenterLeaderboardImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardImagesV2_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardImageV2CreateRequest"]; };
    output: Schemas["GameCenterLeaderboardImageV2Response"];
  };
  "gameCenterLeaderboardImagesV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "version" | "image")>; "include"?: Array<("localization")>; }; };
    output: Schemas["GameCenterLeaderboardImageV2Response"];
  };
  "gameCenterLeaderboardImagesV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardImageV2UpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardImageV2Response"];
  };
  "gameCenterLeaderboardImagesV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardLocalizations_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardLocalizationCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardLocalizationResponse"];
  };
  "gameCenterLeaderboardLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterLeaderboardImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterLeaderboardLocalization")>; "include"?: Array<("gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; }; };
    output: Schemas["GameCenterLeaderboardLocalizationResponse"];
  };
  "gameCenterLeaderboardLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardLocalizationUpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardLocalizationResponse"];
  };
  "gameCenterLeaderboardLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardLocalizationsV2_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardLocalizationV2CreateRequest"]; };
    output: Schemas["GameCenterLeaderboardLocalizationV2Response"];
  };
  "gameCenterLeaderboardLocalizationsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "version" | "image")>; "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "fields[gameCenterLeaderboardImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterLeaderboardLocalizationV2Response"];
  };
  "gameCenterLeaderboardLocalizationsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardLocalizationV2UpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardLocalizationV2Response"];
  };
  "gameCenterLeaderboardLocalizationsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardReleases_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardReleaseCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardReleaseResponse"];
  };
  "gameCenterLeaderboardReleases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "include"?: Array<("gameCenterDetail" | "gameCenterLeaderboard")>; }; };
    output: Schemas["GameCenterLeaderboardReleaseResponse"];
  };
  "gameCenterLeaderboardReleases_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardSetImages_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetImageCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetImageResponse"];
  };
  "gameCenterLeaderboardSetImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterLeaderboardSetLocalization")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "include"?: Array<("gameCenterLeaderboardSetLocalization")>; }; };
    output: Schemas["GameCenterLeaderboardSetImageResponse"];
  };
  "gameCenterLeaderboardSetImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetImageUpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetImageResponse"];
  };
  "gameCenterLeaderboardSetImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardSetImagesV2_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetImageV2CreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetImageV2Response"];
  };
  "gameCenterLeaderboardSetImagesV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "version" | "image")>; "include"?: Array<("localization")>; }; };
    output: Schemas["GameCenterLeaderboardSetImageV2Response"];
  };
  "gameCenterLeaderboardSetImagesV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetImageV2UpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetImageV2Response"];
  };
  "gameCenterLeaderboardSetImagesV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardSetLocalizations_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetLocalizationCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetLocalizationResponse"];
  };
  "gameCenterLeaderboardSetLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboardSetImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterLeaderboardSetLocalization")>; "include"?: Array<("gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; }; };
    output: Schemas["GameCenterLeaderboardSetLocalizationResponse"];
  };
  "gameCenterLeaderboardSetLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetLocalizationUpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetLocalizationResponse"];
  };
  "gameCenterLeaderboardSetLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardSetLocalizationsV2_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetLocalizationV2CreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetLocalizationV2Response"];
  };
  "gameCenterLeaderboardSetLocalizationsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "version" | "image")>; "fields[gameCenterLeaderboardSetVersions]"?: Array<("version" | "state" | "leaderboardSet" | "localizations")>; "fields[gameCenterLeaderboardSetImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterLeaderboardSetLocalizationV2Response"];
  };
  "gameCenterLeaderboardSetLocalizationsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetLocalizationV2UpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetLocalizationV2Response"];
  };
  "gameCenterLeaderboardSetLocalizationsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardSetMemberLocalizations_getCollection": {
    input: { query: { "filter[gameCenterLeaderboardSet]": Array<string>; "filter[gameCenterLeaderboard]": Array<string>; "fields[gameCenterLeaderboardSetMemberLocalizations]"?: Array<("name" | "locale" | "gameCenterLeaderboardSet" | "gameCenterLeaderboard")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit"?: number; "include"?: Array<("gameCenterLeaderboardSet" | "gameCenterLeaderboard")>; }; };
    output: Schemas["GameCenterLeaderboardSetMemberLocalizationsResponse"];
  };
  "gameCenterLeaderboardSetMemberLocalizations_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetMemberLocalizationCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetMemberLocalizationResponse"];
  };
  "gameCenterLeaderboardSetMemberLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetMemberLocalizationUpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetMemberLocalizationResponse"];
  };
  "gameCenterLeaderboardSetMemberLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardSetReleases_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetReleaseCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetReleaseResponse"];
  };
  "gameCenterLeaderboardSetReleases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "include"?: Array<("gameCenterDetail" | "gameCenterLeaderboardSet")>; }; };
    output: Schemas["GameCenterLeaderboardSetReleaseResponse"];
  };
  "gameCenterLeaderboardSetReleases_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardSetVersionsV2_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetVersionV2CreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetVersionV2Response"];
  };
  "gameCenterLeaderboardSetVersionsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetVersions]"?: Array<("version" | "state" | "leaderboardSet" | "localizations")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "version" | "image")>; "include"?: Array<("leaderboardSet" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetVersionV2Response"];
  };
  "gameCenterLeaderboardSetsV2_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetV2CreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetV2Response"];
  };
  "gameCenterLeaderboardSetsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterLeaderboardSetVersions]"?: Array<("version" | "state" | "leaderboardSet" | "localizations")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "limit[gameCenterLeaderboards]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetV2Response"];
  };
  "gameCenterLeaderboardSetsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetV2UpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetV2Response"];
  };
  "gameCenterLeaderboardSetsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardSets_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardSetCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetResponse"];
  };
  "gameCenterLeaderboardSets_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "limit[gameCenterLeaderboards]"?: number; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetResponse"];
  };
  "gameCenterLeaderboardSets_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetUpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardSetResponse"];
  };
  "gameCenterLeaderboardSets_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardVersionsV2_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardVersionV2CreateRequest"]; };
    output: Schemas["GameCenterLeaderboardVersionV2Response"];
  };
  "gameCenterLeaderboardVersionsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "version" | "image")>; "include"?: Array<("leaderboard" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["GameCenterLeaderboardVersionV2Response"];
  };
  "gameCenterLeaderboards_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardCreateRequest"]; };
    output: Schemas["GameCenterLeaderboardResponse"];
  };
  "gameCenterLeaderboards_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardResponse"];
  };
  "gameCenterLeaderboards_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardUpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardResponse"];
  };
  "gameCenterLeaderboards_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterLeaderboardsV2_createInstance": {
    input: { body: Schemas["GameCenterLeaderboardV2CreateRequest"]; };
    output: Schemas["GameCenterLeaderboardV2Response"];
  };
  "gameCenterLeaderboardsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "activity" | "challenge" | "versions")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterLeaderboardV2Response"];
  };
  "gameCenterLeaderboardsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardV2UpdateRequest"]; };
    output: Schemas["GameCenterLeaderboardV2Response"];
  };
  "gameCenterLeaderboardsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterMatchmakingQueues_getCollection": {
    input: { query?: { "fields[gameCenterMatchmakingQueues]"?: Array<("referenceName" | "classicMatchmakingBundleIds" | "ruleSet" | "experimentRuleSet")>; "fields[gameCenterMatchmakingRuleSets]"?: Array<("referenceName" | "ruleLanguageVersion" | "minPlayers" | "maxPlayers" | "teams" | "rules" | "matchmakingQueues")>; "limit"?: number; "include"?: Array<("ruleSet" | "experimentRuleSet")>; }; };
    output: Schemas["GameCenterMatchmakingQueuesResponse"];
  };
  "gameCenterMatchmakingQueues_createInstance": {
    input: { body: Schemas["GameCenterMatchmakingQueueCreateRequest"]; };
    output: Schemas["GameCenterMatchmakingQueueResponse"];
  };
  "gameCenterMatchmakingQueues_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterMatchmakingQueues]"?: Array<("referenceName" | "classicMatchmakingBundleIds" | "ruleSet" | "experimentRuleSet")>; "fields[gameCenterMatchmakingRuleSets]"?: Array<("referenceName" | "ruleLanguageVersion" | "minPlayers" | "maxPlayers" | "teams" | "rules" | "matchmakingQueues")>; "include"?: Array<("ruleSet" | "experimentRuleSet")>; }; };
    output: Schemas["GameCenterMatchmakingQueueResponse"];
  };
  "gameCenterMatchmakingQueues_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterMatchmakingQueueUpdateRequest"]; };
    output: Schemas["GameCenterMatchmakingQueueResponse"];
  };
  "gameCenterMatchmakingQueues_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterMatchmakingRuleSetTests_createInstance": {
    input: { body: Schemas["GameCenterMatchmakingRuleSetTestCreateRequest"]; };
    output: Schemas["GameCenterMatchmakingRuleSetTestResponse"];
  };
  "gameCenterMatchmakingRuleSets_getCollection": {
    input: { query?: { "fields[gameCenterMatchmakingRuleSets]"?: Array<("referenceName" | "ruleLanguageVersion" | "minPlayers" | "maxPlayers" | "teams" | "rules" | "matchmakingQueues")>; "fields[gameCenterMatchmakingTeams]"?: Array<("referenceName" | "minPlayers" | "maxPlayers")>; "fields[gameCenterMatchmakingRules]"?: Array<("referenceName" | "description" | "type" | "expression" | "weight")>; "fields[gameCenterMatchmakingQueues]"?: Array<("referenceName" | "classicMatchmakingBundleIds" | "ruleSet" | "experimentRuleSet")>; "limit"?: number; "include"?: Array<("teams" | "rules" | "matchmakingQueues")>; "limit[matchmakingQueues]"?: number; "limit[rules]"?: number; "limit[teams]"?: number; }; };
    output: Schemas["GameCenterMatchmakingRuleSetsResponse"];
  };
  "gameCenterMatchmakingRuleSets_createInstance": {
    input: { body: Schemas["GameCenterMatchmakingRuleSetCreateRequest"]; };
    output: Schemas["GameCenterMatchmakingRuleSetResponse"];
  };
  "gameCenterMatchmakingRuleSets_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterMatchmakingRuleSets]"?: Array<("referenceName" | "ruleLanguageVersion" | "minPlayers" | "maxPlayers" | "teams" | "rules" | "matchmakingQueues")>; "fields[gameCenterMatchmakingTeams]"?: Array<("referenceName" | "minPlayers" | "maxPlayers")>; "fields[gameCenterMatchmakingRules]"?: Array<("referenceName" | "description" | "type" | "expression" | "weight")>; "fields[gameCenterMatchmakingQueues]"?: Array<("referenceName" | "classicMatchmakingBundleIds" | "ruleSet" | "experimentRuleSet")>; "include"?: Array<("teams" | "rules" | "matchmakingQueues")>; "limit[matchmakingQueues]"?: number; "limit[rules]"?: number; "limit[teams]"?: number; }; };
    output: Schemas["GameCenterMatchmakingRuleSetResponse"];
  };
  "gameCenterMatchmakingRuleSets_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterMatchmakingRuleSetUpdateRequest"]; };
    output: Schemas["GameCenterMatchmakingRuleSetResponse"];
  };
  "gameCenterMatchmakingRuleSets_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterMatchmakingRules_createInstance": {
    input: { body: Schemas["GameCenterMatchmakingRuleCreateRequest"]; };
    output: Schemas["GameCenterMatchmakingRuleResponse"];
  };
  "gameCenterMatchmakingRules_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterMatchmakingRuleUpdateRequest"]; };
    output: Schemas["GameCenterMatchmakingRuleResponse"];
  };
  "gameCenterMatchmakingRules_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterMatchmakingTeams_createInstance": {
    input: { body: Schemas["GameCenterMatchmakingTeamCreateRequest"]; };
    output: Schemas["GameCenterMatchmakingTeamResponse"];
  };
  "gameCenterMatchmakingTeams_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterMatchmakingTeamUpdateRequest"]; };
    output: Schemas["GameCenterMatchmakingTeamResponse"];
  };
  "gameCenterMatchmakingTeams_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "gameCenterPlayerAchievementSubmissions_createInstance": {
    input: { body: Schemas["GameCenterPlayerAchievementSubmissionCreateRequest"]; };
    output: Schemas["GameCenterPlayerAchievementSubmissionResponse"];
  };
  "gameCenterScoreModerations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["GameCenterScoreModerationUpdateRequest"]; };
    output: Schemas["GameCenterScoreModerationResponse"];
  };
  "inAppPurchaseAppStoreReviewScreenshots_createInstance": {
    input: { body: Schemas["InAppPurchaseAppStoreReviewScreenshotCreateRequest"]; };
    output: Schemas["InAppPurchaseAppStoreReviewScreenshotResponse"];
  };
  "inAppPurchaseAppStoreReviewScreenshots_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "inAppPurchaseV2")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "include"?: Array<("inAppPurchaseV2")>; }; };
    output: Schemas["InAppPurchaseAppStoreReviewScreenshotResponse"];
  };
  "inAppPurchaseAppStoreReviewScreenshots_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseAppStoreReviewScreenshotUpdateRequest"]; };
    output: Schemas["InAppPurchaseAppStoreReviewScreenshotResponse"];
  };
  "inAppPurchaseAppStoreReviewScreenshots_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "inAppPurchaseAvailabilities_createInstance": {
    input: { body: Schemas["InAppPurchaseAvailabilityCreateRequest"]; };
    output: Schemas["InAppPurchaseAvailabilityResponse"];
  };
  "inAppPurchaseAvailabilities_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("availableTerritories")>; "limit[availableTerritories]"?: number; }; };
    output: Schemas["InAppPurchaseAvailabilityResponse"];
  };
  "inAppPurchaseContents_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseContents]"?: Array<("fileName" | "fileSize" | "url" | "lastModifiedDate" | "inAppPurchaseV2")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "include"?: Array<("inAppPurchaseV2")>; }; };
    output: Schemas["InAppPurchaseContentResponse"];
  };
  "inAppPurchaseImages_createInstance": {
    input: { body: Schemas["InAppPurchaseImageCreateRequest"]; };
    output: Schemas["InAppPurchaseImageResponse"];
  };
  "inAppPurchaseImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "inAppPurchase")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "include"?: Array<("inAppPurchase")>; }; };
    output: Schemas["InAppPurchaseImageResponse"];
  };
  "inAppPurchaseImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseImageUpdateRequest"]; };
    output: Schemas["InAppPurchaseImageResponse"];
  };
  "inAppPurchaseImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "inAppPurchaseImagesV2_createInstance": {
    input: { body: Schemas["InAppPurchaseImageV2CreateRequest"]; };
    output: Schemas["InAppPurchaseImageV2Response"];
  };
  "inAppPurchaseImagesV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["InAppPurchaseImageV2Response"];
  };
  "inAppPurchaseImagesV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseImageV2UpdateRequest"]; };
    output: Schemas["InAppPurchaseImageV2Response"];
  };
  "inAppPurchaseImagesV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "inAppPurchaseLocalizations_createInstance": {
    input: { body: Schemas["InAppPurchaseLocalizationCreateRequest"]; };
    output: Schemas["InAppPurchaseLocalizationResponse"];
  };
  "inAppPurchaseLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "inAppPurchaseV2")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "include"?: Array<("inAppPurchaseV2")>; }; };
    output: Schemas["InAppPurchaseLocalizationResponse"];
  };
  "inAppPurchaseLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseLocalizationUpdateRequest"]; };
    output: Schemas["InAppPurchaseLocalizationResponse"];
  };
  "inAppPurchaseLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "inAppPurchaseLocalizationsV2_createInstance": {
    input: { body: Schemas["InAppPurchaseLocalizationV2CreateRequest"]; };
    output: Schemas["InAppPurchaseLocalizationV2Response"];
  };
  "inAppPurchaseLocalizationsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseLocalizations]"?: Array<("name" | "locale" | "description" | "version")>; "fields[inAppPurchaseVersions]"?: Array<("version" | "state" | "inAppPurchase" | "image" | "images" | "localizations")>; "include"?: Array<("version")>; }; };
    output: Schemas["InAppPurchaseLocalizationV2Response"];
  };
  "inAppPurchaseLocalizationsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseLocalizationV2UpdateRequest"]; };
    output: Schemas["InAppPurchaseLocalizationV2Response"];
  };
  "inAppPurchaseLocalizationsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "inAppPurchaseOfferCodeCustomCodes_createInstance": {
    input: { body: Schemas["InAppPurchaseOfferCodeCustomCodeCreateRequest"]; };
    output: Schemas["InAppPurchaseOfferCodeCustomCodeResponse"];
  };
  "inAppPurchaseOfferCodeCustomCodes_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseOfferCodeCustomCodes]"?: Array<("customCode" | "numberOfCodes" | "createdDate" | "expirationDate" | "active" | "createdByActor" | "deactivatedByActor")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "include"?: Array<("createdByActor" | "deactivatedByActor")>; }; };
    output: Schemas["InAppPurchaseOfferCodeCustomCodeResponse"];
  };
  "inAppPurchaseOfferCodeCustomCodes_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseOfferCodeCustomCodeUpdateRequest"]; };
    output: Schemas["InAppPurchaseOfferCodeCustomCodeResponse"];
  };
  "inAppPurchaseOfferCodeOneTimeUseCodes_createInstance": {
    input: { body: Schemas["InAppPurchaseOfferCodeOneTimeUseCodeCreateRequest"]; };
    output: Schemas["InAppPurchaseOfferCodeOneTimeUseCodeResponse"];
  };
  "inAppPurchaseOfferCodeOneTimeUseCodes_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseOfferCodeOneTimeUseCodes]"?: Array<("numberOfCodes" | "createdDate" | "expirationDate" | "active" | "environment" | "values" | "createdByActor" | "deactivatedByActor")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "include"?: Array<("createdByActor" | "deactivatedByActor")>; }; };
    output: Schemas["InAppPurchaseOfferCodeOneTimeUseCodeResponse"];
  };
  "inAppPurchaseOfferCodeOneTimeUseCodes_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseOfferCodeOneTimeUseCodeUpdateRequest"]; };
    output: Schemas["InAppPurchaseOfferCodeOneTimeUseCodeResponse"];
  };
  "inAppPurchaseOfferCodes_createInstance": {
    input: { body: Schemas["InAppPurchaseOfferCodeCreateRequest"]; };
    output: Schemas["InAppPurchaseOfferCodeResponse"];
  };
  "inAppPurchaseOfferCodes_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseOfferCodes]"?: Array<("name" | "customerEligibilities" | "productionCodeCount" | "sandboxCodeCount" | "active" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[inAppPurchaseOfferCodeOneTimeUseCodes]"?: Array<("numberOfCodes" | "createdDate" | "expirationDate" | "active" | "environment" | "values" | "createdByActor" | "deactivatedByActor")>; "fields[inAppPurchaseOfferCodeCustomCodes]"?: Array<("customCode" | "numberOfCodes" | "createdDate" | "expirationDate" | "active" | "createdByActor" | "deactivatedByActor")>; "fields[inAppPurchaseOfferPrices]"?: Array<("territory" | "pricePoint")>; "include"?: Array<("oneTimeUseCodes" | "customCodes" | "prices")>; "limit[customCodes]"?: number; "limit[oneTimeUseCodes]"?: number; "limit[prices]"?: number; }; };
    output: Schemas["InAppPurchaseOfferCodeResponse"];
  };
  "inAppPurchaseOfferCodes_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseOfferCodeUpdateRequest"]; };
    output: Schemas["InAppPurchaseOfferCodeResponse"];
  };
  "inAppPurchasePriceSchedules_createInstance": {
    input: { body: Schemas["InAppPurchasePriceScheduleCreateRequest"]; };
    output: Schemas["InAppPurchasePriceScheduleResponse"];
  };
  "inAppPurchasePriceSchedules_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchasePriceSchedules]"?: Array<("baseTerritory" | "manualPrices" | "automaticPrices")>; "fields[territories]"?: Array<("currency")>; "fields[inAppPurchasePrices]"?: Array<("startDate" | "endDate" | "manual" | "inAppPurchasePricePoint" | "territory")>; "include"?: Array<("baseTerritory" | "manualPrices" | "automaticPrices")>; "limit[automaticPrices]"?: number; "limit[manualPrices]"?: number; }; };
    output: Schemas["InAppPurchasePriceScheduleResponse"];
  };
  "inAppPurchaseSubmissions_createInstance": {
    input: { body: Schemas["InAppPurchaseSubmissionCreateRequest"]; };
    output: Schemas["InAppPurchaseSubmissionResponse"];
  };
  "inAppPurchaseVersions_createInstance": {
    input: { body: Schemas["InAppPurchaseVersionCreateRequest"]; };
    output: Schemas["InAppPurchaseVersionResponse"];
  };
  "inAppPurchaseVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseVersions]"?: Array<("version" | "state" | "inAppPurchase" | "image" | "images" | "localizations")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "fields[inAppPurchaseLocalizations]"?: Array<("name" | "locale" | "description" | "version")>; "include"?: Array<("inAppPurchase" | "image" | "images" | "localizations")>; "limit[images]"?: number; "limit[localizations]"?: number; }; };
    output: Schemas["InAppPurchaseVersionResponse"];
  };
  "inAppPurchases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchases]"?: Array<("referenceName" | "productId" | "inAppPurchaseType" | "state" | "apps")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("apps")>; "limit[apps]"?: number; }; };
    output: Schemas["InAppPurchaseResponse"];
  };
  "inAppPurchasesV2_createInstance": {
    input: { body: Schemas["InAppPurchaseV2CreateRequest"]; };
    output: Schemas["InAppPurchaseV2Response"];
  };
  "inAppPurchasesV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[inAppPurchaseLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "inAppPurchaseV2")>; "fields[inAppPurchasePricePoints]"?: Array<("customerPrice" | "proceeds" | "territory" | "equalizations")>; "fields[inAppPurchaseContents]"?: Array<("fileName" | "fileSize" | "url" | "lastModifiedDate" | "inAppPurchaseV2")>; "fields[inAppPurchaseAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "inAppPurchaseV2")>; "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[inAppPurchasePriceSchedules]"?: Array<("baseTerritory" | "manualPrices" | "automaticPrices")>; "fields[inAppPurchaseAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "inAppPurchase")>; "fields[inAppPurchaseOfferCodes]"?: Array<("name" | "customerEligibilities" | "productionCodeCount" | "sandboxCodeCount" | "active" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[inAppPurchaseVersions]"?: Array<("version" | "state" | "inAppPurchase" | "image" | "images" | "localizations")>; "include"?: Array<("inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "limit[images]"?: number; "limit[inAppPurchaseLocalizations]"?: number; "limit[offerCodes]"?: number; "limit[pricePoints]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["InAppPurchaseV2Response"];
  };
  "inAppPurchasesV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["InAppPurchaseV2UpdateRequest"]; };
    output: Schemas["InAppPurchaseV2Response"];
  };
  "inAppPurchasesV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "marketplaceSearchDetails_createInstance": {
    input: { body: Schemas["MarketplaceSearchDetailCreateRequest"]; };
    output: Schemas["MarketplaceSearchDetailResponse"];
  };
  "marketplaceSearchDetails_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["MarketplaceSearchDetailUpdateRequest"]; };
    output: Schemas["MarketplaceSearchDetailResponse"];
  };
  "marketplaceSearchDetails_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "marketplaceWebhooks_getCollection": {
    input: { query?: { "fields[marketplaceWebhooks]"?: Array<("endpointUrl")>; "limit"?: number; }; };
    output: Schemas["MarketplaceWebhooksResponse"];
  };
  "marketplaceWebhooks_createInstance": {
    input: { body: Schemas["MarketplaceWebhookCreateRequest"]; };
    output: Schemas["MarketplaceWebhookResponse"];
  };
  "marketplaceWebhooks_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["MarketplaceWebhookUpdateRequest"]; };
    output: Schemas["MarketplaceWebhookResponse"];
  };
  "marketplaceWebhooks_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "merchantIds_getCollection": {
    input: { query?: { "filter[name]"?: Array<string>; "filter[identifier]"?: Array<string>; "sort"?: Array<("name" | "-name" | "identifier" | "-identifier")>; "fields[merchantIds]"?: Array<("name" | "identifier" | "certificates")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "limit"?: number; "include"?: Array<("certificates")>; "limit[certificates]"?: number; }; };
    output: Schemas["MerchantIdsResponse"];
  };
  "merchantIds_createInstance": {
    input: { body: Schemas["MerchantIdCreateRequest"]; };
    output: Schemas["MerchantIdResponse"];
  };
  "merchantIds_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[merchantIds]"?: Array<("name" | "identifier" | "certificates")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "include"?: Array<("certificates")>; "limit[certificates]"?: number; }; };
    output: Schemas["MerchantIdResponse"];
  };
  "merchantIds_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["MerchantIdUpdateRequest"]; };
    output: Schemas["MerchantIdResponse"];
  };
  "merchantIds_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "nominations_getCollection": {
    input: { query: { "filter[type]"?: Array<("APP_LAUNCH" | "APP_ENHANCEMENTS" | "NEW_CONTENT")>; "filter[state]": Array<("DRAFT" | "SUBMITTED" | "ARCHIVED")>; "filter[hasInAppEvents]"?: Array<string>; "filter[relatedApps]"?: Array<string>; "sort"?: Array<("lastModifiedDate" | "-lastModifiedDate" | "publishStartDate" | "-publishStartDate" | "publishEndDate" | "-publishEndDate" | "name" | "-name" | "type" | "-type")>; "fields[nominations]"?: Array<("name" | "type" | "description" | "createdDate" | "lastModifiedDate" | "submittedDate" | "state" | "publishStartDate" | "publishEndDate" | "deviceFamilies" | "locales" | "supplementalMaterialsUris" | "hasInAppEvents" | "launchInSelectMarketsFirst" | "notes" | "preOrderEnabled" | "relatedApps" | "createdByActor" | "lastModifiedByActor" | "submittedByActor" | "inAppEvents" | "supportedTerritories")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("relatedApps" | "createdByActor" | "lastModifiedByActor" | "submittedByActor" | "inAppEvents" | "supportedTerritories")>; "limit[inAppEvents]"?: number; "limit[relatedApps]"?: number; "limit[supportedTerritories]"?: number; }; };
    output: Schemas["NominationsResponse"];
  };
  "nominations_createInstance": {
    input: { body: Schemas["NominationCreateRequest"]; };
    output: Schemas["NominationResponse"];
  };
  "nominations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[nominations]"?: Array<("name" | "type" | "description" | "createdDate" | "lastModifiedDate" | "submittedDate" | "state" | "publishStartDate" | "publishEndDate" | "deviceFamilies" | "locales" | "supplementalMaterialsUris" | "hasInAppEvents" | "launchInSelectMarketsFirst" | "notes" | "preOrderEnabled" | "relatedApps" | "createdByActor" | "lastModifiedByActor" | "submittedByActor" | "inAppEvents" | "supportedTerritories")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("relatedApps" | "createdByActor" | "lastModifiedByActor" | "submittedByActor" | "inAppEvents" | "supportedTerritories")>; "limit[inAppEvents]"?: number; "limit[relatedApps]"?: number; "limit[supportedTerritories]"?: number; }; };
    output: Schemas["NominationResponse"];
  };
  "nominations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["NominationUpdateRequest"]; };
    output: Schemas["NominationResponse"];
  };
  "nominations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "passTypeIds_getCollection": {
    input: { query?: { "filter[name]"?: Array<string>; "filter[identifier]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("name" | "-name" | "identifier" | "-identifier" | "id" | "-id")>; "fields[passTypeIds]"?: Array<("name" | "identifier" | "certificates")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "limit"?: number; "include"?: Array<("certificates")>; "limit[certificates]"?: number; }; };
    output: Schemas["PassTypeIdsResponse"];
  };
  "passTypeIds_createInstance": {
    input: { body: Schemas["PassTypeIdCreateRequest"]; };
    output: Schemas["PassTypeIdResponse"];
  };
  "passTypeIds_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[passTypeIds]"?: Array<("name" | "identifier" | "certificates")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "include"?: Array<("certificates")>; "limit[certificates]"?: number; }; };
    output: Schemas["PassTypeIdResponse"];
  };
  "passTypeIds_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["PassTypeIdUpdateRequest"]; };
    output: Schemas["PassTypeIdResponse"];
  };
  "passTypeIds_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "preReleaseVersions_getCollection": {
    input: { query?: { "filter[builds.buildAudienceType]"?: Array<("INTERNAL_ONLY" | "APP_STORE_ELIGIBLE")>; "filter[builds.expired]"?: Array<string>; "filter[builds.processingState]"?: Array<("PROCESSING" | "FAILED" | "INVALID" | "VALID")>; "filter[builds.version]"?: Array<string>; "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[version]"?: Array<string>; "filter[app]"?: Array<string>; "filter[builds]"?: Array<string>; "sort"?: Array<("version" | "-version")>; "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("builds" | "app")>; "limit[builds]"?: number; }; };
    output: Schemas["PreReleaseVersionsResponse"];
  };
  "preReleaseVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("builds" | "app")>; "limit[builds]"?: number; }; };
    output: Schemas["PrereleaseVersionResponse"];
  };
  "profiles_getCollection": {
    input: { query?: { "filter[name]"?: Array<string>; "filter[profileType]"?: Array<("IOS_APP_DEVELOPMENT" | "IOS_APP_STORE" | "IOS_APP_ADHOC" | "IOS_APP_INHOUSE" | "MAC_APP_DEVELOPMENT" | "MAC_APP_STORE" | "MAC_APP_DIRECT" | "TVOS_APP_DEVELOPMENT" | "TVOS_APP_STORE" | "TVOS_APP_ADHOC" | "TVOS_APP_INHOUSE" | "MAC_CATALYST_APP_DEVELOPMENT" | "MAC_CATALYST_APP_STORE" | "MAC_CATALYST_APP_DIRECT")>; "filter[profileState]"?: Array<("ACTIVE" | "INVALID")>; "filter[id]"?: Array<string>; "sort"?: Array<("name" | "-name" | "profileType" | "-profileType" | "profileState" | "-profileState" | "id" | "-id")>; "fields[profiles]"?: Array<("name" | "platform" | "profileType" | "profileState" | "profileContent" | "uuid" | "createdDate" | "expirationDate" | "bundleId" | "devices" | "certificates")>; "fields[bundleIds]"?: Array<("name" | "platform" | "identifier" | "seedId" | "profiles" | "bundleIdCapabilities" | "app")>; "fields[devices]"?: Array<("name" | "platform" | "udid" | "deviceClass" | "status" | "model" | "addedDate")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "limit"?: number; "include"?: Array<("bundleId" | "devices" | "certificates")>; "limit[certificates]"?: number; "limit[devices]"?: number; }; };
    output: Schemas["ProfilesResponse"];
  };
  "profiles_createInstance": {
    input: { body: Schemas["ProfileCreateRequest"]; };
    output: Schemas["ProfileResponse"];
  };
  "profiles_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[profiles]"?: Array<("name" | "platform" | "profileType" | "profileState" | "profileContent" | "uuid" | "createdDate" | "expirationDate" | "bundleId" | "devices" | "certificates")>; "fields[bundleIds]"?: Array<("name" | "platform" | "identifier" | "seedId" | "profiles" | "bundleIdCapabilities" | "app")>; "fields[devices]"?: Array<("name" | "platform" | "udid" | "deviceClass" | "status" | "model" | "addedDate")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "include"?: Array<("bundleId" | "devices" | "certificates")>; "limit[certificates]"?: number; "limit[devices]"?: number; }; };
    output: Schemas["ProfileResponse"];
  };
  "profiles_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "promotedPurchases_createInstance": {
    input: { body: Schemas["PromotedPurchaseCreateRequest"]; };
    output: Schemas["PromotedPurchaseResponse"];
  };
  "promotedPurchases_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("inAppPurchaseV2" | "subscription")>; }; };
    output: Schemas["PromotedPurchaseResponse"];
  };
  "promotedPurchases_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["PromotedPurchaseUpdateRequest"]; };
    output: Schemas["PromotedPurchaseResponse"];
  };
  "promotedPurchases_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "retentionMessageLocalizations_createInstance": {
    input: { body: Schemas["RetentionMessageLocalizationCreateRequest"]; };
    output: Schemas["RetentionMessageLocalizationResponse"];
  };
  "retentionMessageLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[retentionMessageLocalizations]"?: Array<("locale" | "header" | "body" | "retentionMessageVersion")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "include"?: Array<("retentionMessageVersion")>; }; };
    output: Schemas["RetentionMessageLocalizationResponse"];
  };
  "retentionMessageLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["RetentionMessageLocalizationUpdateRequest"]; };
    output: Schemas["RetentionMessageLocalizationResponse"];
  };
  "retentionMessageLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "retentionMessageVersions_createInstance": {
    input: { body: Schemas["RetentionMessageVersionCreateRequest"]; };
    output: Schemas["RetentionMessageVersionResponse"];
  };
  "retentionMessageVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "fields[retentionMessageLocalizations]"?: Array<("locale" | "header" | "body" | "retentionMessageVersion")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "include"?: Array<("retentionMessage" | "localizations" | "placement")>; "limit[localizations]"?: number; }; };
    output: Schemas["RetentionMessageVersionResponse"];
  };
  "retentionMessages_createInstance": {
    input: { body: Schemas["RetentionMessageCreateRequest"]; };
    output: Schemas["RetentionMessageResponse"];
  };
  "retentionMessages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("versions" | "subscriptions")>; "limit[subscriptions]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["RetentionMessageResponse"];
  };
  "retentionMessages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "retentionOffers_createInstance": {
    input: { body: Schemas["RetentionOfferCreateRequest"]; };
    output: Schemas["RetentionOfferResponse"];
  };
  "retentionOffers_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[retentionOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[retentionOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "include"?: Array<("subscription" | "prices")>; "limit[prices]"?: number; }; };
    output: Schemas["RetentionOfferResponse"];
  };
  "retentionOffers_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["RetentionOfferUpdateRequest"]; };
    output: Schemas["RetentionOfferResponse"];
  };
  "retentionOffers_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "reviewSubmissionItems_createInstance": {
    input: { body: Schemas["ReviewSubmissionItemCreateRequest"]; };
    output: Schemas["ReviewSubmissionItemResponse"];
  };
  "reviewSubmissionItems_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["ReviewSubmissionItemUpdateRequest"]; };
    output: Schemas["ReviewSubmissionItemResponse"];
  };
  "reviewSubmissionItems_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "reviewSubmissions_getCollection": {
    input: { query: { "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[state]"?: Array<("READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "UNRESOLVED_ISSUES" | "CANCELING" | "COMPLETING" | "COMPLETE")>; "filter[app]": Array<string>; "fields[reviewSubmissions]"?: Array<("platform" | "submittedDate" | "state" | "app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[reviewSubmissionItems]"?: Array<("state" | "appStoreVersion" | "appCustomProductPageVersion" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appEvent" | "appAssetLibraryImage" | "appAssetLibraryVideo" | "backgroundAssetVersion" | "gameCenterAchievementVersion" | "gameCenterActivityVersion" | "gameCenterChallengeVersion" | "gameCenterLeaderboardSetVersion" | "gameCenterLeaderboardVersion" | "inAppPurchaseVersion" | "subscriptionVersion" | "subscriptionGroupVersion" | "retentionMessageVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "limit"?: number; "include"?: Array<("app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "limit[items]"?: number; }; };
    output: Schemas["ReviewSubmissionsResponse"];
  };
  "reviewSubmissions_createInstance": {
    input: { body: Schemas["ReviewSubmissionCreateRequest"]; };
    output: Schemas["ReviewSubmissionResponse"];
  };
  "reviewSubmissions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[reviewSubmissions]"?: Array<("platform" | "submittedDate" | "state" | "app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[reviewSubmissionItems]"?: Array<("state" | "appStoreVersion" | "appCustomProductPageVersion" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appEvent" | "appAssetLibraryImage" | "appAssetLibraryVideo" | "backgroundAssetVersion" | "gameCenterAchievementVersion" | "gameCenterActivityVersion" | "gameCenterChallengeVersion" | "gameCenterLeaderboardSetVersion" | "gameCenterLeaderboardVersion" | "inAppPurchaseVersion" | "subscriptionVersion" | "subscriptionGroupVersion" | "retentionMessageVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "include"?: Array<("app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "limit[items]"?: number; }; };
    output: Schemas["ReviewSubmissionResponse"];
  };
  "reviewSubmissions_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["ReviewSubmissionUpdateRequest"]; };
    output: Schemas["ReviewSubmissionResponse"];
  };
  "routingAppCoverages_createInstance": {
    input: { body: Schemas["RoutingAppCoverageCreateRequest"]; };
    output: Schemas["RoutingAppCoverageResponse"];
  };
  "routingAppCoverages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[routingAppCoverages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "include"?: Array<("appStoreVersion")>; }; };
    output: Schemas["RoutingAppCoverageResponse"];
  };
  "routingAppCoverages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["RoutingAppCoverageUpdateRequest"]; };
    output: Schemas["RoutingAppCoverageResponse"];
  };
  "routingAppCoverages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "salesReports_getCollection": {
    input: { query: { "filter[vendorNumber]": Array<string>; "filter[reportType]": Array<("SALES" | "PRE_ORDER" | "NEWSSTAND" | "SUBSCRIPTION" | "SUBSCRIPTION_EVENT" | "SUBSCRIBER" | "SUBSCRIPTION_OFFER_CODE_REDEMPTION" | "INSTALLS" | "FIRST_ANNUAL" | "WIN_BACK_ELIGIBILITY")>; "filter[reportSubType]": Array<("SUMMARY" | "DETAILED" | "SUMMARY_INSTALL_TYPE" | "SUMMARY_TERRITORY" | "SUMMARY_CHANNEL")>; "filter[frequency]": Array<("DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY")>; "filter[reportDate]"?: Array<string>; "filter[version]"?: Array<string>; }; };
    output: Schemas["gzip"];
  };
  "sandboxTestersV2_getCollection": {
    input: { query?: { "fields[sandboxTesters]"?: Array<("firstName" | "lastName" | "acAccountName" | "territory" | "applePayCompatible" | "interruptPurchases" | "subscriptionRenewalRate")>; "limit"?: number; }; };
    output: Schemas["SandboxTestersV2Response"];
  };
  "sandboxTestersV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SandboxTesterV2UpdateRequest"]; };
    output: Schemas["SandboxTesterV2Response"];
  };
  "sandboxTestersClearPurchaseHistoryRequestV2_createInstance": {
    input: { body: Schemas["SandboxTestersClearPurchaseHistoryRequestV2CreateRequest"]; };
    output: Schemas["SandboxTestersClearPurchaseHistoryRequestV2Response"];
  };
  "scmGitReferences_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "include"?: Array<("repository")>; }; };
    output: Schemas["ScmGitReferenceResponse"];
  };
  "scmProviders_getCollection": {
    input: { query?: { "fields[scmProviders]"?: Array<("scmProviderType" | "url" | "repositories")>; "limit"?: number; }; };
    output: Schemas["ScmProvidersResponse"];
  };
  "scmProviders_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[scmProviders]"?: Array<("scmProviderType" | "url" | "repositories")>; }; };
    output: Schemas["ScmProviderResponse"];
  };
  "scmPullRequests_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[scmPullRequests]"?: Array<("title" | "number" | "webUrl" | "sourceRepositoryOwner" | "sourceRepositoryName" | "sourceBranchName" | "destinationRepositoryOwner" | "destinationRepositoryName" | "destinationBranchName" | "isClosed" | "isCrossRepository" | "repository")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "include"?: Array<("repository")>; }; };
    output: Schemas["ScmPullRequestResponse"];
  };
  "scmRepositories_getCollection": {
    input: { query?: { "filter[id]"?: Array<string>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "fields[scmProviders]"?: Array<("scmProviderType" | "url" | "repositories")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "limit"?: number; "include"?: Array<("scmProvider" | "defaultBranch")>; }; };
    output: Schemas["ScmRepositoriesResponse"];
  };
  "scmRepositories_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "fields[scmProviders]"?: Array<("scmProviderType" | "url" | "repositories")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "include"?: Array<("scmProvider" | "defaultBranch")>; }; };
    output: Schemas["ScmRepositoryResponse"];
  };
  "subscriptionAppStoreReviewScreenshots_createInstance": {
    input: { body: Schemas["SubscriptionAppStoreReviewScreenshotCreateRequest"]; };
    output: Schemas["SubscriptionAppStoreReviewScreenshotResponse"];
  };
  "subscriptionAppStoreReviewScreenshots_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "subscription")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("subscription")>; }; };
    output: Schemas["SubscriptionAppStoreReviewScreenshotResponse"];
  };
  "subscriptionAppStoreReviewScreenshots_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionAppStoreReviewScreenshotUpdateRequest"]; };
    output: Schemas["SubscriptionAppStoreReviewScreenshotResponse"];
  };
  "subscriptionAppStoreReviewScreenshots_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionAvailabilities_createInstance": {
    input: { body: Schemas["SubscriptionAvailabilityCreateRequest"]; };
    output: Schemas["SubscriptionAvailabilityResponse"];
  };
  "subscriptionAvailabilities_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("availableTerritories")>; "limit[availableTerritories]"?: number; }; };
    output: Schemas["SubscriptionAvailabilityResponse"];
  };
  "subscriptionGracePeriods_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionGracePeriods]"?: Array<("optIn" | "sandboxOptIn" | "duration" | "renewalType")>; }; };
    output: Schemas["SubscriptionGracePeriodResponse"];
  };
  "subscriptionGracePeriods_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionGracePeriodUpdateRequest"]; };
    output: Schemas["SubscriptionGracePeriodResponse"];
  };
  "subscriptionGroupLocalizationsV2_createInstance": {
    input: { body: Schemas["SubscriptionGroupLocalizationV2CreateRequest"]; };
    output: Schemas["SubscriptionGroupLocalizationV2Response"];
  };
  "subscriptionGroupLocalizationsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionGroupLocalizations]"?: Array<("name" | "customAppName" | "locale" | "version")>; "fields[subscriptionGroupVersions]"?: Array<("version" | "state" | "subscriptionGroup" | "localizations")>; "include"?: Array<("version")>; }; };
    output: Schemas["SubscriptionGroupLocalizationV2Response"];
  };
  "subscriptionGroupLocalizationsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionGroupLocalizationV2UpdateRequest"]; };
    output: Schemas["SubscriptionGroupLocalizationV2Response"];
  };
  "subscriptionGroupLocalizationsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionGroupLocalizations_createInstance": {
    input: { body: Schemas["SubscriptionGroupLocalizationCreateRequest"]; };
    output: Schemas["SubscriptionGroupLocalizationResponse"];
  };
  "subscriptionGroupLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionGroupLocalizations]"?: Array<("name" | "customAppName" | "locale" | "state" | "subscriptionGroup")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "include"?: Array<("subscriptionGroup")>; }; };
    output: Schemas["SubscriptionGroupLocalizationResponse"];
  };
  "subscriptionGroupLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionGroupLocalizationUpdateRequest"]; };
    output: Schemas["SubscriptionGroupLocalizationResponse"];
  };
  "subscriptionGroupLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionGroupSubmissions_createInstance": {
    input: { body: Schemas["SubscriptionGroupSubmissionCreateRequest"]; };
    output: Schemas["SubscriptionGroupSubmissionResponse"];
  };
  "subscriptionGroupVersions_createInstance": {
    input: { body: Schemas["SubscriptionGroupVersionCreateRequest"]; };
    output: Schemas["SubscriptionGroupVersionResponse"];
  };
  "subscriptionGroupVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionGroupVersions]"?: Array<("version" | "state" | "subscriptionGroup" | "localizations")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[subscriptionGroupLocalizations]"?: Array<("name" | "customAppName" | "locale" | "version")>; "include"?: Array<("subscriptionGroup" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["SubscriptionGroupVersionResponse"];
  };
  "subscriptionGroups_createInstance": {
    input: { body: Schemas["SubscriptionGroupCreateRequest"]; };
    output: Schemas["SubscriptionGroupResponse"];
  };
  "subscriptionGroups_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionGroupLocalizations]"?: Array<("name" | "customAppName" | "locale" | "state" | "subscriptionGroup")>; "fields[subscriptionGroupVersions]"?: Array<("version" | "state" | "subscriptionGroup" | "localizations")>; "include"?: Array<("subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "limit[subscriptionGroupLocalizations]"?: number; "limit[subscriptions]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["SubscriptionGroupResponse"];
  };
  "subscriptionGroups_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionGroupUpdateRequest"]; };
    output: Schemas["SubscriptionGroupResponse"];
  };
  "subscriptionGroups_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionImages_createInstance": {
    input: { body: Schemas["SubscriptionImageCreateRequest"]; };
    output: Schemas["SubscriptionImageResponse"];
  };
  "subscriptionImages_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "subscription")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("subscription")>; }; };
    output: Schemas["SubscriptionImageResponse"];
  };
  "subscriptionImages_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionImageUpdateRequest"]; };
    output: Schemas["SubscriptionImageResponse"];
  };
  "subscriptionImages_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionImagesV2_createInstance": {
    input: { body: Schemas["SubscriptionImageV2CreateRequest"]; };
    output: Schemas["SubscriptionImageV2Response"];
  };
  "subscriptionImagesV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["SubscriptionImageV2Response"];
  };
  "subscriptionImagesV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionImageV2UpdateRequest"]; };
    output: Schemas["SubscriptionImageV2Response"];
  };
  "subscriptionImagesV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionIntroductoryOffers_createInstance": {
    input: { body: Schemas["SubscriptionIntroductoryOfferCreateRequest"]; };
    output: Schemas["SubscriptionIntroductoryOfferResponse"];
  };
  "subscriptionIntroductoryOffers_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionIntroductoryOfferUpdateRequest"]; };
    output: Schemas["SubscriptionIntroductoryOfferResponse"];
  };
  "subscriptionIntroductoryOffers_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionLocalizationsV2_createInstance": {
    input: { body: Schemas["SubscriptionLocalizationV2CreateRequest"]; };
    output: Schemas["SubscriptionLocalizationV2Response"];
  };
  "subscriptionLocalizationsV2_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "version")>; "fields[subscriptionVersions]"?: Array<("version" | "state" | "subscription" | "image" | "images" | "localizations")>; "include"?: Array<("version")>; }; };
    output: Schemas["SubscriptionLocalizationV2Response"];
  };
  "subscriptionLocalizationsV2_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionLocalizationV2UpdateRequest"]; };
    output: Schemas["SubscriptionLocalizationV2Response"];
  };
  "subscriptionLocalizationsV2_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionLocalizations_createInstance": {
    input: { body: Schemas["SubscriptionLocalizationCreateRequest"]; };
    output: Schemas["SubscriptionLocalizationResponse"];
  };
  "subscriptionLocalizations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "subscription")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("subscription")>; }; };
    output: Schemas["SubscriptionLocalizationResponse"];
  };
  "subscriptionLocalizations_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionLocalizationUpdateRequest"]; };
    output: Schemas["SubscriptionLocalizationResponse"];
  };
  "subscriptionLocalizations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionOfferCodeCustomCodes_createInstance": {
    input: { body: Schemas["SubscriptionOfferCodeCustomCodeCreateRequest"]; };
    output: Schemas["SubscriptionOfferCodeCustomCodeResponse"];
  };
  "subscriptionOfferCodeCustomCodes_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionOfferCodeCustomCodes]"?: Array<("customCode" | "numberOfCodes" | "createdDate" | "expirationDate" | "active" | "offerCode")>; "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "include"?: Array<("offerCode")>; }; };
    output: Schemas["SubscriptionOfferCodeCustomCodeResponse"];
  };
  "subscriptionOfferCodeCustomCodes_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionOfferCodeCustomCodeUpdateRequest"]; };
    output: Schemas["SubscriptionOfferCodeCustomCodeResponse"];
  };
  "subscriptionOfferCodeOneTimeUseCodes_createInstance": {
    input: { body: Schemas["SubscriptionOfferCodeOneTimeUseCodeCreateRequest"]; };
    output: Schemas["SubscriptionOfferCodeOneTimeUseCodeResponse"];
  };
  "subscriptionOfferCodeOneTimeUseCodes_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionOfferCodeOneTimeUseCodes]"?: Array<("numberOfCodes" | "createdDate" | "expirationDate" | "active" | "environment" | "offerCode" | "values")>; "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "include"?: Array<("offerCode")>; }; };
    output: Schemas["SubscriptionOfferCodeOneTimeUseCodeResponse"];
  };
  "subscriptionOfferCodeOneTimeUseCodes_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionOfferCodeOneTimeUseCodeUpdateRequest"]; };
    output: Schemas["SubscriptionOfferCodeOneTimeUseCodeResponse"];
  };
  "subscriptionOfferCodes_createInstance": {
    input: { body: Schemas["SubscriptionOfferCodeCreateRequest"]; };
    output: Schemas["SubscriptionOfferCodeResponse"];
  };
  "subscriptionOfferCodes_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionOfferCodeOneTimeUseCodes]"?: Array<("numberOfCodes" | "createdDate" | "expirationDate" | "active" | "environment" | "offerCode" | "values")>; "fields[subscriptionOfferCodeCustomCodes]"?: Array<("customCode" | "numberOfCodes" | "createdDate" | "expirationDate" | "active" | "offerCode")>; "fields[subscriptionOfferCodePrices]"?: Array<("territory" | "subscriptionPricePoint")>; "include"?: Array<("subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "limit[customCodes]"?: number; "limit[oneTimeUseCodes]"?: number; "limit[prices]"?: number; }; };
    output: Schemas["SubscriptionOfferCodeResponse"];
  };
  "subscriptionOfferCodes_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionOfferCodeUpdateRequest"]; };
    output: Schemas["SubscriptionOfferCodeResponse"];
  };
  "subscriptionPlanAvailabilities_createInstance": {
    input: { body: Schemas["SubscriptionPlanAvailabilityCreateRequest"]; };
    output: Schemas["SubscriptionPlanAvailabilityResponse"];
  };
  "subscriptionPlanAvailabilities_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionPlanAvailabilities]"?: Array<("availableInNewTerritories" | "planType" | "availableTerritories")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("availableTerritories")>; "limit[availableTerritories]"?: number; }; };
    output: Schemas["SubscriptionPlanAvailabilityResponse"];
  };
  "subscriptionPlanAvailabilities_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionPlanAvailabilityUpdateRequest"]; };
    output: Schemas["SubscriptionPlanAvailabilityResponse"];
  };
  "subscriptionPriceChangePreviews_createInstance": {
    input: { body: Schemas["SubscriptionPriceChangePreviewCreateRequest"]; };
    output: Schemas["SubscriptionPriceChangePreviewResponse"];
  };
  "subscriptionPricePoints_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("territory")>; }; };
    output: Schemas["SubscriptionPricePointResponse"];
  };
  "subscriptionPriceTierEqualizations_createInstance": {
    input: { query?: { "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "include"?: Array<("priceTierPricePoints")>; "limit[priceTierPricePoints]"?: number; "fields[subscriptionPriceTierEqualizations]"?: Array<("equalizedPrices" | "priceTierPricePoints")>; }; body: Schemas["SubscriptionPriceTierEqualizationCreateRequest"]; };
    output: Schemas["SubscriptionPriceTierEqualizationResponse"];
  };
  "subscriptionPriceTiers_getCollection": {
    input: { query: { "filter[subscription]": Array<string>; "filter[territory]"?: Array<string>; "fields[subscriptionPriceTiers]"?: Array<("minQuantity" | "subscriptionPricePoint")>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "limit"?: number; "include"?: Array<("subscriptionPricePoint")>; }; };
    output: Schemas["SubscriptionPriceTiersResponse"];
  };
  "subscriptionPrices_createInstance": {
    input: { body: Schemas["SubscriptionPriceCreateRequest"]; };
    output: Schemas["SubscriptionPriceResponse"];
  };
  "subscriptionPrices_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionPromotionalOffers_createInstance": {
    input: { body: Schemas["SubscriptionPromotionalOfferCreateRequest"]; };
    output: Schemas["SubscriptionPromotionalOfferResponse"];
  };
  "subscriptionPromotionalOffers_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionPromotionalOffers]"?: Array<("duration" | "name" | "numberOfPeriods" | "offerCode" | "offerMode" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionPromotionalOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "include"?: Array<("subscription" | "prices")>; "limit[prices]"?: number; }; };
    output: Schemas["SubscriptionPromotionalOfferResponse"];
  };
  "subscriptionPromotionalOffers_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionPromotionalOfferUpdateRequest"]; };
    output: Schemas["SubscriptionPromotionalOfferResponse"];
  };
  "subscriptionPromotionalOffers_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "subscriptionSubmissions_createInstance": {
    input: { body: Schemas["SubscriptionSubmissionCreateRequest"]; };
    output: Schemas["SubscriptionSubmissionResponse"];
  };
  "subscriptionVersions_createInstance": {
    input: { body: Schemas["SubscriptionVersionCreateRequest"]; };
    output: Schemas["SubscriptionVersionResponse"];
  };
  "subscriptionVersions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionVersions]"?: Array<("version" | "state" | "subscription" | "image" | "images" | "localizations")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "version")>; "include"?: Array<("subscription" | "image" | "images" | "localizations")>; "limit[images]"?: number; "limit[localizations]"?: number; }; };
    output: Schemas["SubscriptionVersionResponse"];
  };
  "subscriptions_createInstance": {
    input: { body: Schemas["SubscriptionCreateRequest"]; };
    output: Schemas["SubscriptionResponse"];
  };
  "subscriptions_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "subscription")>; "fields[subscriptionAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "subscription")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[subscriptionIntroductoryOffers]"?: Array<("startDate" | "endDate" | "duration" | "offerMode" | "numberOfPeriods" | "targetSubscriptionPlanType" | "subscription" | "territory" | "subscriptionPricePoint")>; "fields[subscriptionPromotionalOffers]"?: Array<("duration" | "name" | "numberOfPeriods" | "offerCode" | "offerMode" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[subscriptionPrices]"?: Array<("startDate" | "preserved" | "planType" | "territory" | "subscriptionPricePoint" | "additionalPriceTiers")>; "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[subscriptionAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[winBackOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityTimeSinceLastSubscribedInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "startDate" | "endDate" | "priority" | "promotionIntent" | "targetSubscriptionPlanType" | "prices")>; "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "subscription")>; "fields[subscriptionPlanAvailabilities]"?: Array<("availableInNewTerritories" | "planType" | "availableTerritories")>; "fields[subscriptionVersions]"?: Array<("version" | "state" | "subscription" | "image" | "images" | "localizations")>; "fields[retentionOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "include"?: Array<("subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "limit[images]"?: number; "limit[introductoryOffers]"?: number; "limit[offerCodes]"?: number; "limit[planAvailabilities]"?: number; "limit[prices]"?: number; "limit[promotionalOffers]"?: number; "limit[retentionMessageOffers]"?: number; "limit[retentionOffers]"?: number; "limit[subscriptionLocalizations]"?: number; "limit[versions]"?: number; "limit[winBackOffers]"?: number; }; };
    output: Schemas["SubscriptionResponse"];
  };
  "subscriptions_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionUpdateRequest"]; };
    output: Schemas["SubscriptionResponse"];
  };
  "subscriptions_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "territories_getCollection": {
    input: { query?: { "fields[territories]"?: Array<("currency")>; "limit"?: number; }; };
    output: Schemas["TerritoriesResponse"];
  };
  "territoryAvailabilities_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["TerritoryAvailabilityUpdateRequest"]; };
    output: Schemas["TerritoryAvailabilityResponse"];
  };
  "userInvitations_getCollection": {
    input: { query?: { "filter[email]"?: Array<string>; "filter[roles]"?: Array<("ADMIN" | "FINANCE" | "ACCOUNT_HOLDER" | "SALES" | "MARKETING" | "APP_MANAGER" | "DEVELOPER" | "ACCESS_TO_REPORTS" | "CUSTOMER_SUPPORT" | "CREATE_APPS" | "CLOUD_MANAGED_DEVELOPER_ID" | "CLOUD_MANAGED_APP_DISTRIBUTION" | "GENERATE_INDIVIDUAL_KEYS")>; "filter[visibleApps]"?: Array<string>; "sort"?: Array<("email" | "-email" | "lastName" | "-lastName")>; "fields[userInvitations]"?: Array<("email" | "firstName" | "lastName" | "expirationDate" | "roles" | "allAppsVisible" | "provisioningAllowed" | "visibleApps")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("visibleApps")>; "limit[visibleApps]"?: number; }; };
    output: Schemas["UserInvitationsResponse"];
  };
  "userInvitations_createInstance": {
    input: { body: Schemas["UserInvitationCreateRequest"]; };
    output: Schemas["UserInvitationResponse"];
  };
  "userInvitations_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[userInvitations]"?: Array<("email" | "firstName" | "lastName" | "expirationDate" | "roles" | "allAppsVisible" | "provisioningAllowed" | "visibleApps")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("visibleApps")>; "limit[visibleApps]"?: number; }; };
    output: Schemas["UserInvitationResponse"];
  };
  "userInvitations_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "users_getCollection": {
    input: { query?: { "filter[username]"?: Array<string>; "filter[roles]"?: Array<("ADMIN" | "FINANCE" | "ACCOUNT_HOLDER" | "SALES" | "MARKETING" | "APP_MANAGER" | "DEVELOPER" | "ACCESS_TO_REPORTS" | "CUSTOMER_SUPPORT" | "CREATE_APPS" | "CLOUD_MANAGED_DEVELOPER_ID" | "CLOUD_MANAGED_APP_DISTRIBUTION" | "GENERATE_INDIVIDUAL_KEYS")>; "filter[visibleApps]"?: Array<string>; "sort"?: Array<("username" | "-username" | "lastName" | "-lastName")>; "fields[users]"?: Array<("username" | "firstName" | "lastName" | "roles" | "allAppsVisible" | "provisioningAllowed" | "visibleApps")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("visibleApps")>; "limit[visibleApps]"?: number; }; };
    output: Schemas["UsersResponse"];
  };
  "users_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[users]"?: Array<("username" | "firstName" | "lastName" | "roles" | "allAppsVisible" | "provisioningAllowed" | "visibleApps")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("visibleApps")>; "limit[visibleApps]"?: number; }; };
    output: Schemas["UserResponse"];
  };
  "users_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["UserUpdateRequest"]; };
    output: Schemas["UserResponse"];
  };
  "users_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "webhookDeliveries_createInstance": {
    input: { body: Schemas["WebhookDeliveryCreateRequest"]; };
    output: Schemas["WebhookDeliveryResponse"];
  };
  "webhookPings_createInstance": {
    input: { body: Schemas["WebhookPingCreateRequest"]; };
    output: Schemas["WebhookPingResponse"];
  };
  "webhooks_createInstance": {
    input: { body: Schemas["WebhookCreateRequest"]; };
    output: Schemas["WebhookResponse"];
  };
  "webhooks_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[webhooks]"?: Array<("enabled" | "eventTypes" | "name" | "url" | "app" | "deliveries")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "include"?: Array<("app")>; }; };
    output: Schemas["WebhookResponse"];
  };
  "webhooks_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["WebhookUpdateRequest"]; };
    output: Schemas["WebhookResponse"];
  };
  "webhooks_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "winBackOffers_createInstance": {
    input: { body: Schemas["WinBackOfferCreateRequest"]; };
    output: Schemas["WinBackOfferResponse"];
  };
  "winBackOffers_getInstance": {
    input: { path: { "id": string; }; query?: { "fields[winBackOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityTimeSinceLastSubscribedInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "startDate" | "endDate" | "priority" | "promotionIntent" | "targetSubscriptionPlanType" | "prices")>; "fields[winBackOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "include"?: Array<("prices")>; "limit[prices]"?: number; }; };
    output: Schemas["WinBackOfferResponse"];
  };
  "winBackOffers_updateInstance": {
    input: { path: { "id": string; }; body: Schemas["WinBackOfferUpdateRequest"]; };
    output: Schemas["WinBackOfferResponse"];
  };
  "winBackOffers_deleteInstance": {
    input: { path: { "id": string; }; };
    output: void;
  };
  "alternativeDistributionPackageVersions_deltas_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AlternativeDistributionPackageVersionDeltasLinkagesResponse"];
  };
  "alternativeDistributionPackageVersions_deltas_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionPackageDeltas]"?: Array<("url" | "urlExpirationDate" | "alternativeDistributionKeyBlob" | "fileChecksum")>; "limit"?: number; }; };
    output: Schemas["AlternativeDistributionPackageDeltasResponse"];
  };
  "alternativeDistributionPackageVersions_variants_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AlternativeDistributionPackageVersionVariantsLinkagesResponse"];
  };
  "alternativeDistributionPackageVersions_variants_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionPackageVariants]"?: Array<("url" | "urlExpirationDate" | "alternativeDistributionKeyBlob" | "fileChecksum")>; "limit"?: number; }; };
    output: Schemas["AlternativeDistributionPackageVariantsResponse"];
  };
  "alternativeDistributionPackages_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AlternativeDistributionPackageVersionsLinkagesResponse"];
  };
  "alternativeDistributionPackages_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[state]"?: Array<("COMPLETED" | "REPLACED")>; "fields[alternativeDistributionPackageVersions]"?: Array<("url" | "urlExpirationDate" | "version" | "fileChecksum" | "state" | "variants" | "deltas" | "alternativeDistributionPackage")>; "fields[alternativeDistributionPackageVariants]"?: Array<("url" | "urlExpirationDate" | "alternativeDistributionKeyBlob" | "fileChecksum")>; "fields[alternativeDistributionPackageDeltas]"?: Array<("url" | "urlExpirationDate" | "alternativeDistributionKeyBlob" | "fileChecksum")>; "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "limit"?: number; "include"?: Array<("variants" | "deltas" | "alternativeDistributionPackage")>; "limit[variants]"?: number; "limit[deltas]"?: number; }; };
    output: Schemas["AlternativeDistributionPackageVersionsResponse"];
  };
  "analyticsReportInstances_segments_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AnalyticsReportInstanceSegmentsLinkagesResponse"];
  };
  "analyticsReportInstances_segments_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[analyticsReportSegments]"?: Array<("checksum" | "sizeInBytes" | "url")>; "limit"?: number; }; };
    output: Schemas["AnalyticsReportSegmentsResponse"];
  };
  "analyticsReportRequests_reports_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AnalyticsReportRequestReportsLinkagesResponse"];
  };
  "analyticsReportRequests_reports_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[name]"?: Array<string>; "filter[category]"?: Array<("APP_USAGE" | "APP_STORE_ENGAGEMENT" | "COMMERCE" | "FRAMEWORK_USAGE" | "PERFORMANCE")>; "fields[analyticsReports]"?: Array<("name" | "category" | "instances")>; "limit"?: number; }; };
    output: Schemas["AnalyticsReportsResponse"];
  };
  "analyticsReports_instances_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AnalyticsReportInstancesLinkagesResponse"];
  };
  "analyticsReports_instances_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[granularity]"?: Array<("DAILY" | "WEEKLY" | "MONTHLY")>; "filter[processingDate]"?: Array<string>; "fields[analyticsReportInstances]"?: Array<("granularity" | "processingDate" | "segments")>; "limit"?: number; }; };
    output: Schemas["AnalyticsReportInstancesResponse"];
  };
  "appAssetLibraries_images_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAssetLibraryImagesLinkagesResponse"];
  };
  "appAssetLibraries_images_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[category]"?: Array<("CREATIVE_ASSETS" | "APP_SCREENSHOTS_AND_PREVIEWS")>; "filter[state]"?: Array<("AWAITING_UPLOAD" | "UPLOAD_COMPLETE" | "FAILED" | "COMPLETE" | "PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REJECTED" | "ARCHIVED")>; "filter[referenceName]"?: Array<string>; "filter[specId]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate" | "lastModifiedDate" | "-lastModifiedDate" | "referenceName" | "-referenceName")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "limit"?: number; "include"?: Array<("placements")>; "limit[placements]"?: number; }; };
    output: Schemas["AppAssetLibraryImagesResponse"];
  };
  "appAssetLibraries_videos_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAssetLibraryVideosLinkagesResponse"];
  };
  "appAssetLibraries_videos_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[category]"?: Array<("CREATIVE_ASSETS" | "APP_SCREENSHOTS_AND_PREVIEWS")>; "filter[state]"?: Array<("AWAITING_UPLOAD" | "UPLOAD_COMPLETE" | "FAILED" | "COMPLETE" | "PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REJECTED" | "ARCHIVED")>; "filter[referenceName]"?: Array<string>; "filter[specId]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate" | "lastModifiedDate" | "-lastModifiedDate" | "referenceName" | "-referenceName")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "limit"?: number; "include"?: Array<("placements")>; "limit[placements]"?: number; }; };
    output: Schemas["AppAssetLibraryVideosResponse"];
  };
  "appAssetLibraryImages_placements_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAssetLibraryImagePlacementsLinkagesResponse"];
  };
  "appAssetLibraryImages_placements_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[placementType]"?: Array<("APP_SCREENSHOT" | "IMESSAGE_APP_SCREENSHOT" | "APP_PREVIEW" | "PRODUCT_PAGE_HEADER_ASSET" | "APP_STORE_SEARCH_RESULTS_ASSET" | "SEARCH_RESULTS_ADS_ASSET" | "TODAY_TAB_ADS_ASSET" | "EVENT_CARD_ASSET" | "EVENT_DETAILS_PAGE_ASSET" | "RETENTION_MESSAGE_ASSET")>; "filter[placementGroup]"?: Array<string>; "filter[state]"?: Array<("ASSET_PROCESSING" | "FAILED" | "PARENT_PREPARE_FOR_SUBMISSION" | "PARENT_READY_FOR_REVIEW" | "PARENT_WAITING_FOR_REVIEW" | "PARENT_IN_REVIEW" | "PARENT_APPROVED")>; "filter[video]"?: Array<string>; "filter[appEventLocalization]"?: Array<string>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appCustomProductPageLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate" | "lastModifiedDate" | "-lastModifiedDate" | "placementGroupPosition" | "-placementGroupPosition")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "limit"?: number; "include"?: Array<("image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; }; };
    output: Schemas["AppAssetLibraryPlacementsResponse"];
  };
  "appAssetLibraryVideos_placements_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAssetLibraryVideoPlacementsLinkagesResponse"];
  };
  "appAssetLibraryVideos_placements_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[placementType]"?: Array<("APP_SCREENSHOT" | "IMESSAGE_APP_SCREENSHOT" | "APP_PREVIEW" | "PRODUCT_PAGE_HEADER_ASSET" | "APP_STORE_SEARCH_RESULTS_ASSET" | "SEARCH_RESULTS_ADS_ASSET" | "TODAY_TAB_ADS_ASSET" | "EVENT_CARD_ASSET" | "EVENT_DETAILS_PAGE_ASSET" | "RETENTION_MESSAGE_ASSET")>; "filter[placementGroup]"?: Array<string>; "filter[state]"?: Array<("ASSET_PROCESSING" | "FAILED" | "PARENT_PREPARE_FOR_SUBMISSION" | "PARENT_READY_FOR_REVIEW" | "PARENT_WAITING_FOR_REVIEW" | "PARENT_IN_REVIEW" | "PARENT_APPROVED")>; "filter[image]"?: Array<string>; "filter[appEventLocalization]"?: Array<string>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appCustomProductPageLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate" | "lastModifiedDate" | "-lastModifiedDate" | "placementGroupPosition" | "-placementGroupPosition")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "limit"?: number; "include"?: Array<("image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; }; };
    output: Schemas["AppAssetLibraryPlacementsResponse"];
  };
  "appAvailabilitiesV2_territoryAvailabilities_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAvailabilityV2TerritoryAvailabilitiesLinkagesResponse"];
  };
  "appAvailabilitiesV2_territoryAvailabilities_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[territoryAvailabilities]"?: Array<("available" | "releaseDate" | "preOrderEnabled" | "preOrderPublishDate" | "contentStatuses" | "territory")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territory")>; }; };
    output: Schemas["TerritoryAvailabilitiesResponse"];
  };
  "appCategories_parent_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppCategoryParentLinkageResponse"];
  };
  "appCategories_parent_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; }; };
    output: Schemas["AppCategoryWithoutIncludesResponse"];
  };
  "appCategories_subcategories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppCategorySubcategoriesLinkagesResponse"];
  };
  "appCategories_subcategories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "limit"?: number; }; };
    output: Schemas["AppCategoriesWithoutIncludesResponse"];
  };
  "appClipDefaultExperienceLocalizations_appClipHeaderImage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppClipDefaultExperienceLocalizationAppClipHeaderImageLinkageResponse"];
  };
  "appClipDefaultExperienceLocalizations_appClipHeaderImage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appClipHeaderImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "appClipDefaultExperienceLocalization")>; "fields[appClipDefaultExperienceLocalizations]"?: Array<("locale" | "subtitle" | "appClipDefaultExperience" | "appClipHeaderImage")>; "include"?: Array<("appClipDefaultExperienceLocalization")>; }; };
    output: Schemas["AppClipHeaderImageResponse"];
  };
  "appClipDefaultExperiences_appClipAppStoreReviewDetail_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppClipDefaultExperienceAppClipAppStoreReviewDetailLinkageResponse"];
  };
  "appClipDefaultExperiences_appClipAppStoreReviewDetail_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appClipAppStoreReviewDetails]"?: Array<("invocationUrls" | "appClipDefaultExperience")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "include"?: Array<("appClipDefaultExperience")>; }; };
    output: Schemas["AppClipAppStoreReviewDetailResponse"];
  };
  "appClipDefaultExperiences_appClipDefaultExperienceLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppClipDefaultExperienceAppClipDefaultExperienceLocalizationsLinkagesResponse"];
  };
  "appClipDefaultExperiences_appClipDefaultExperienceLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[locale]"?: Array<string>; "fields[appClipDefaultExperienceLocalizations]"?: Array<("locale" | "subtitle" | "appClipDefaultExperience" | "appClipHeaderImage")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appClipHeaderImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "appClipDefaultExperienceLocalization")>; "limit"?: number; "include"?: Array<("appClipDefaultExperience" | "appClipHeaderImage")>; }; };
    output: Schemas["AppClipDefaultExperienceLocalizationsResponse"];
  };
  "appClipDefaultExperiences_releaseWithAppStoreVersion_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppClipDefaultExperienceReleaseWithAppStoreVersionLinkageResponse"];
  };
  "appClipDefaultExperiences_releaseWithAppStoreVersion_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppClipDefaultExperienceReleaseWithAppStoreVersionLinkageRequest"]; };
    output: void;
  };
  "appClipDefaultExperiences_releaseWithAppStoreVersion_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[appStoreVersionPhasedReleases]"?: Array<("phasedReleaseState" | "startDate" | "totalPauseDuration" | "currentDayNumber")>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[routingAppCoverages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreVersion")>; "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "fields[appStoreVersionSubmissions]"?: Array<("appStoreVersion")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "include"?: Array<("app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "alternativeDistributionPackage")>; "limit[appStoreVersionLocalizations]"?: number; "limit[appStoreVersionExperiments]"?: number; "limit[appStoreVersionExperimentsV2]"?: number; }; };
    output: Schemas["AppStoreVersionResponse"];
  };
  "appClips_appClipAdvancedExperiences_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppClipAppClipAdvancedExperiencesLinkagesResponse"];
  };
  "appClips_appClipAdvancedExperiences_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[status]"?: Array<("RECEIVED" | "DEACTIVATED" | "APP_TRANSFER_IN_PROGRESS")>; "filter[placeStatus]"?: Array<("PENDING" | "MATCHED" | "NO_MATCH")>; "filter[action]"?: Array<("OPEN" | "VIEW" | "PLAY")>; "fields[appClipAdvancedExperiences]"?: Array<("link" | "version" | "status" | "action" | "isPoweredBy" | "place" | "placeStatus" | "businessCategory" | "defaultLanguage" | "appClip" | "headerImage" | "localizations")>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[appClipAdvancedExperienceImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "fields[appClipAdvancedExperienceLocalizations]"?: Array<("language" | "title" | "subtitle")>; "limit"?: number; "include"?: Array<("appClip" | "headerImage" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["AppClipAdvancedExperiencesResponse"];
  };
  "appClips_appClipDefaultExperiences_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppClipAppClipDefaultExperiencesLinkagesResponse"];
  };
  "appClips_appClipDefaultExperiences_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "exists[releaseWithAppStoreVersion]"?: boolean; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appClipDefaultExperienceLocalizations]"?: Array<("locale" | "subtitle" | "appClipDefaultExperience" | "appClipHeaderImage")>; "fields[appClipAppStoreReviewDetails]"?: Array<("invocationUrls" | "appClipDefaultExperience")>; "limit"?: number; "include"?: Array<("appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "limit[appClipDefaultExperienceLocalizations]"?: number; }; };
    output: Schemas["AppClipDefaultExperiencesResponse"];
  };
  "appCustomProductPageLocalizations_appPreviewSets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppCustomProductPageLocalizationAppPreviewSetsLinkagesResponse"];
  };
  "appCustomProductPageLocalizations_appPreviewSets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[previewType]"?: Array<("IPHONE_67" | "IPHONE_61" | "IPHONE_65" | "IPHONE_58" | "IPHONE_55" | "IPHONE_47" | "IPHONE_40" | "IPHONE_35" | "IPAD_PRO_3GEN_129" | "IPAD_PRO_3GEN_11" | "IPAD_PRO_129" | "IPAD_105" | "IPAD_97" | "DESKTOP" | "APPLE_TV" | "APPLE_VISION_PRO")>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appPreviews]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "previewFrameTimeCode" | "mimeType" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appPreviewSet")>; "limit"?: number; "include"?: Array<("appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "limit[appPreviews]"?: number; }; };
    output: Schemas["AppPreviewSetsResponse"];
  };
  "appCustomProductPageLocalizations_appScreenshotSets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppCustomProductPageLocalizationAppScreenshotSetsLinkagesResponse"];
  };
  "appCustomProductPageLocalizations_appScreenshotSets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[screenshotDisplayType]"?: Array<("APP_IPHONE_67" | "APP_IPHONE_61" | "APP_IPHONE_65" | "APP_IPHONE_58" | "APP_IPHONE_55" | "APP_IPHONE_47" | "APP_IPHONE_40" | "APP_IPHONE_35" | "APP_IPAD_PRO_3GEN_129" | "APP_IPAD_PRO_3GEN_11" | "APP_IPAD_PRO_129" | "APP_IPAD_105" | "APP_IPAD_97" | "APP_DESKTOP" | "APP_WATCH_ULTRA" | "APP_WATCH_SERIES_10" | "APP_WATCH_SERIES_7" | "APP_WATCH_SERIES_4" | "APP_WATCH_SERIES_3" | "APP_APPLE_TV" | "APP_APPLE_VISION_PRO" | "IMESSAGE_APP_IPHONE_67" | "IMESSAGE_APP_IPHONE_61" | "IMESSAGE_APP_IPHONE_65" | "IMESSAGE_APP_IPHONE_58" | "IMESSAGE_APP_IPHONE_55" | "IMESSAGE_APP_IPHONE_47" | "IMESSAGE_APP_IPHONE_40" | "IMESSAGE_APP_IPAD_PRO_3GEN_129" | "IMESSAGE_APP_IPAD_PRO_3GEN_11" | "IMESSAGE_APP_IPAD_PRO_129" | "IMESSAGE_APP_IPAD_105" | "IMESSAGE_APP_IPAD_97")>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "appScreenshotSet")>; "limit"?: number; "include"?: Array<("appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "limit[appScreenshots]"?: number; }; };
    output: Schemas["AppScreenshotSetsResponse"];
  };
  "appCustomProductPageLocalizations_placements_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppCustomProductPageLocalizationPlacementsLinkagesResponse"];
  };
  "appCustomProductPageLocalizations_placements_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[placementType]"?: Array<("APP_SCREENSHOT" | "IMESSAGE_APP_SCREENSHOT" | "APP_PREVIEW" | "PRODUCT_PAGE_HEADER_ASSET" | "APP_STORE_SEARCH_RESULTS_ASSET" | "SEARCH_RESULTS_ADS_ASSET" | "TODAY_TAB_ADS_ASSET" | "EVENT_CARD_ASSET" | "EVENT_DETAILS_PAGE_ASSET" | "RETENTION_MESSAGE_ASSET")>; "filter[placementGroup]"?: Array<string>; "filter[state]"?: Array<("ASSET_PROCESSING" | "FAILED" | "PARENT_PREPARE_FOR_SUBMISSION" | "PARENT_READY_FOR_REVIEW" | "PARENT_WAITING_FOR_REVIEW" | "PARENT_IN_REVIEW" | "PARENT_APPROVED")>; "filter[image]"?: Array<string>; "filter[video]"?: Array<string>; "filter[appEventLocalization]"?: Array<string>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate" | "lastModifiedDate" | "-lastModifiedDate" | "placementGroupPosition" | "-placementGroupPosition")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "limit"?: number; "include"?: Array<("image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; }; };
    output: Schemas["AppAssetLibraryPlacementsResponse"];
  };
  "appCustomProductPageLocalizations_searchKeywords_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppCustomProductPageLocalizationSearchKeywordsLinkagesResponse"];
  };
  "appCustomProductPageLocalizations_searchKeywords_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppCustomProductPageLocalizationSearchKeywordsLinkagesRequest"]; };
    output: void;
  };
  "appCustomProductPageLocalizations_searchKeywords_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppCustomProductPageLocalizationSearchKeywordsLinkagesRequest"]; };
    output: void;
  };
  "appCustomProductPageLocalizations_searchKeywords_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<string>; "filter[locale]"?: Array<string>; "fields[appKeywords]"?: Array<string>; "limit"?: number; }; };
    output: Schemas["AppKeywordsResponse"];
  };
  "appCustomProductPageVersions_appCustomProductPageLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppCustomProductPageVersionAppCustomProductPageLocalizationsLinkagesResponse"];
  };
  "appCustomProductPageVersions_appCustomProductPageLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[locale]"?: Array<string>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageVersions]"?: Array<("version" | "state" | "deepLink" | "appCustomProductPage" | "appCustomProductPageLocalizations")>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appKeywords]"?: Array<string>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "limit"?: number; "include"?: Array<("appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "limit[appScreenshotSets]"?: number; "limit[appPreviewSets]"?: number; "limit[searchKeywords]"?: number; "limit[placements]"?: number; }; };
    output: Schemas["AppCustomProductPageLocalizationsResponse"];
  };
  "appCustomProductPages_appCustomProductPageVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppCustomProductPageAppCustomProductPageVersionsLinkagesResponse"];
  };
  "appCustomProductPages_appCustomProductPageVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[state]"?: Array<("PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REPLACED_WITH_NEW_VERSION" | "REJECTED")>; "fields[appCustomProductPageVersions]"?: Array<("version" | "state" | "deepLink" | "appCustomProductPage" | "appCustomProductPageLocalizations")>; "fields[appCustomProductPages]"?: Array<("name" | "url" | "visible" | "app" | "appCustomProductPageVersions")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "limit"?: number; "include"?: Array<("appCustomProductPage" | "appCustomProductPageLocalizations")>; "limit[appCustomProductPageLocalizations]"?: number; }; };
    output: Schemas["AppCustomProductPageVersionsResponse"];
  };
  "appEncryptionDeclarations_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppEncryptionDeclarationAppLinkageResponse"];
  };
  "appEncryptionDeclarations_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; }; };
    output: Schemas["AppWithoutIncludesResponse"];
  };
  "appEncryptionDeclarations_appEncryptionDeclarationDocument_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppEncryptionDeclarationAppEncryptionDeclarationDocumentLinkageResponse"];
  };
  "appEncryptionDeclarations_appEncryptionDeclarationDocument_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appEncryptionDeclarationDocuments]"?: Array<("fileSize" | "fileName" | "assetToken" | "downloadUrl" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["AppEncryptionDeclarationDocumentResponse"];
  };
  "appEncryptionDeclarations_builds_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppEncryptionDeclarationBuildsLinkagesRequest"]; };
    output: void;
  };
  "appEventLocalizations_appEventScreenshots_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppEventLocalizationAppEventScreenshotsLinkagesResponse"];
  };
  "appEventLocalizations_appEventScreenshots_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appEventScreenshots]"?: Array<("fileSize" | "fileName" | "imageAsset" | "assetToken" | "uploadOperations" | "assetDeliveryState" | "appEventAssetType" | "appEventLocalization")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "limit"?: number; "include"?: Array<("appEventLocalization")>; }; };
    output: Schemas["AppEventScreenshotsResponse"];
  };
  "appEventLocalizations_appEventVideoClips_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppEventLocalizationAppEventVideoClipsLinkagesResponse"];
  };
  "appEventLocalizations_appEventVideoClips_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appEventVideoClips]"?: Array<("fileSize" | "fileName" | "previewFrameTimeCode" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appEventAssetType" | "appEventLocalization")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "limit"?: number; "include"?: Array<("appEventLocalization")>; }; };
    output: Schemas["AppEventVideoClipsResponse"];
  };
  "appEventLocalizations_placements_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppEventLocalizationPlacementsLinkagesResponse"];
  };
  "appEventLocalizations_placements_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[placementType]"?: Array<("APP_SCREENSHOT" | "IMESSAGE_APP_SCREENSHOT" | "APP_PREVIEW" | "PRODUCT_PAGE_HEADER_ASSET" | "APP_STORE_SEARCH_RESULTS_ASSET" | "SEARCH_RESULTS_ADS_ASSET" | "TODAY_TAB_ADS_ASSET" | "EVENT_CARD_ASSET" | "EVENT_DETAILS_PAGE_ASSET" | "RETENTION_MESSAGE_ASSET")>; "filter[placementGroup]"?: Array<string>; "filter[state]"?: Array<("ASSET_PROCESSING" | "FAILED" | "PARENT_PREPARE_FOR_SUBMISSION" | "PARENT_READY_FOR_REVIEW" | "PARENT_WAITING_FOR_REVIEW" | "PARENT_IN_REVIEW" | "PARENT_APPROVED")>; "filter[image]"?: Array<string>; "filter[video]"?: Array<string>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appCustomProductPageLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate" | "lastModifiedDate" | "-lastModifiedDate" | "placementGroupPosition" | "-placementGroupPosition")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "limit"?: number; "include"?: Array<("image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; }; };
    output: Schemas["AppAssetLibraryPlacementsResponse"];
  };
  "appEvents_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppEventLocalizationsLinkagesResponse"];
  };
  "appEvents_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[appEventScreenshots]"?: Array<("fileSize" | "fileName" | "imageAsset" | "assetToken" | "uploadOperations" | "assetDeliveryState" | "appEventAssetType" | "appEventLocalization")>; "fields[appEventVideoClips]"?: Array<("fileSize" | "fileName" | "previewFrameTimeCode" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appEventAssetType" | "appEventLocalization")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "limit"?: number; "include"?: Array<("appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "limit[appEventScreenshots]"?: number; "limit[appEventVideoClips]"?: number; "limit[placements]"?: number; }; };
    output: Schemas["AppEventLocalizationsResponse"];
  };
  "appInfos_ageRatingDeclaration_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppInfoAgeRatingDeclarationLinkageResponse"];
  };
  "appInfos_ageRatingDeclaration_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[ageRatingDeclarations]"?: Array<("advertising" | "alcoholTobaccoOrDrugUseOrReferences" | "contests" | "datingAndRelationships" | "gambling" | "gamblingSimulated" | "gunsOrOtherWeapons" | "healthOrWellnessTopics" | "kidsAgeBand" | "lootBox" | "medicalOrTreatmentInformation" | "messagingAndChat" | "parentalControls" | "profanityOrCrudeHumor" | "ageAssurance" | "sexualContentGraphicAndNudity" | "sexualContentOrNudity" | "sharedLocation" | "socialMedia" | "socialMediaAgeRestricted" | "horrorOrFearThemes" | "matureOrSuggestiveThemes" | "unrestrictedWebAccess" | "userGeneratedContent" | "violenceCartoonOrFantasy" | "violenceRealisticProlongedGraphicOrSadistic" | "violenceRealistic" | "ageRatingOverride" | "ageRatingOverrideV2" | "koreaAgeRatingOverride" | "gracRatingClassificationNumber" | "developerAgeRatingInfoUrl")>; }; };
    output: Schemas["AgeRatingDeclarationResponse"];
  };
  "appInfos_appInfoLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppInfoAppInfoLocalizationsLinkagesResponse"];
  };
  "appInfos_appInfoLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[locale]"?: Array<string>; "fields[appInfoLocalizations]"?: Array<("locale" | "name" | "subtitle" | "privacyPolicyUrl" | "privacyChoicesUrl" | "privacyPolicyText" | "appInfo")>; "fields[appInfos]"?: Array<("appStoreState" | "state" | "appStoreAgeRating" | "australiaAgeRating" | "brazilAgeRating" | "brazilAgeRatingV2" | "franceAgeRating" | "koreaAgeRating" | "app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo" | "territoryAgeRatings")>; "limit"?: number; "include"?: Array<("appInfo")>; }; };
    output: Schemas["AppInfoLocalizationsResponse"];
  };
  "appInfos_primaryCategory_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppInfoPrimaryCategoryLinkageResponse"];
  };
  "appInfos_primaryCategory_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "include"?: Array<("subcategories" | "parent")>; "limit[subcategories]"?: number; }; };
    output: Schemas["AppCategoryResponse"];
  };
  "appInfos_primarySubcategoryOne_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppInfoPrimarySubcategoryOneLinkageResponse"];
  };
  "appInfos_primarySubcategoryOne_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "include"?: Array<("subcategories" | "parent")>; "limit[subcategories]"?: number; }; };
    output: Schemas["AppCategoryResponse"];
  };
  "appInfos_primarySubcategoryTwo_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppInfoPrimarySubcategoryTwoLinkageResponse"];
  };
  "appInfos_primarySubcategoryTwo_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "include"?: Array<("subcategories" | "parent")>; "limit[subcategories]"?: number; }; };
    output: Schemas["AppCategoryResponse"];
  };
  "appInfos_secondaryCategory_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppInfoSecondaryCategoryLinkageResponse"];
  };
  "appInfos_secondaryCategory_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "include"?: Array<("subcategories" | "parent")>; "limit[subcategories]"?: number; }; };
    output: Schemas["AppCategoryResponse"];
  };
  "appInfos_secondarySubcategoryOne_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppInfoSecondarySubcategoryOneLinkageResponse"];
  };
  "appInfos_secondarySubcategoryOne_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "include"?: Array<("subcategories" | "parent")>; "limit[subcategories]"?: number; }; };
    output: Schemas["AppCategoryResponse"];
  };
  "appInfos_secondarySubcategoryTwo_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppInfoSecondarySubcategoryTwoLinkageResponse"];
  };
  "appInfos_secondarySubcategoryTwo_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "include"?: Array<("subcategories" | "parent")>; "limit[subcategories]"?: number; }; };
    output: Schemas["AppCategoryResponse"];
  };
  "appInfos_territoryAgeRatings_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppInfoTerritoryAgeRatingsLinkagesResponse"];
  };
  "appInfos_territoryAgeRatings_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[territoryAgeRatings]"?: Array<("appStoreAgeRating" | "territory")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territory")>; }; };
    output: Schemas["TerritoryAgeRatingsResponse"];
  };
  "appPreviewSets_appPreviews_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppPreviewSetAppPreviewsLinkagesResponse"];
  };
  "appPreviewSets_appPreviews_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppPreviewSetAppPreviewsLinkagesRequest"]; };
    output: void;
  };
  "appPreviewSets_appPreviews_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appPreviews]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "previewFrameTimeCode" | "mimeType" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appPreviewSet")>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "limit"?: number; "include"?: Array<("appPreviewSet")>; }; };
    output: Schemas["AppPreviewsResponse"];
  };
  "appPricePointsV3_equalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppPricePointV3EqualizationsLinkagesResponse"];
  };
  "appPricePointsV3_equalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[appPricePoints]"?: Array<("customerPrice" | "proceeds" | "app" | "equalizations" | "territory")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("app" | "territory")>; }; };
    output: Schemas["AppPricePointsV3Response"];
  };
  "appPriceSchedules_automaticPrices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppPriceScheduleAutomaticPricesLinkagesResponse"];
  };
  "appPriceSchedules_automaticPrices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[startDate]"?: Array<string>; "filter[endDate]"?: Array<string>; "filter[territory]"?: Array<string>; "fields[appPrices]"?: Array<("manual" | "startDate" | "endDate" | "appPricePoint" | "territory")>; "fields[appPricePoints]"?: Array<("customerPrice" | "proceeds" | "app" | "equalizations" | "territory")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("appPricePoint" | "territory")>; }; };
    output: Schemas["AppPricesV2Response"];
  };
  "appPriceSchedules_baseTerritory_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppPriceScheduleBaseTerritoryLinkageResponse"];
  };
  "appPriceSchedules_baseTerritory_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[territories]"?: Array<("currency")>; }; };
    output: Schemas["TerritoryResponse"];
  };
  "appPriceSchedules_manualPrices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppPriceScheduleManualPricesLinkagesResponse"];
  };
  "appPriceSchedules_manualPrices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[startDate]"?: Array<string>; "filter[endDate]"?: Array<string>; "filter[territory]"?: Array<string>; "fields[appPrices]"?: Array<("manual" | "startDate" | "endDate" | "appPricePoint" | "territory")>; "fields[appPricePoints]"?: Array<("customerPrice" | "proceeds" | "app" | "equalizations" | "territory")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("appPricePoint" | "territory")>; }; };
    output: Schemas["AppPricesV2Response"];
  };
  "appScreenshotSets_appScreenshots_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppScreenshotSetAppScreenshotsLinkagesResponse"];
  };
  "appScreenshotSets_appScreenshots_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppScreenshotSetAppScreenshotsLinkagesRequest"]; };
    output: void;
  };
  "appScreenshotSets_appScreenshots_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "appScreenshotSet")>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "limit"?: number; "include"?: Array<("appScreenshotSet")>; }; };
    output: Schemas["AppScreenshotsResponse"];
  };
  "appStoreReviewDetails_appStoreReviewAttachments_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreReviewDetailAppStoreReviewAttachmentsLinkagesResponse"];
  };
  "appStoreReviewDetails_appStoreReviewAttachments_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreReviewAttachments]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreReviewDetail")>; "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "limit"?: number; "include"?: Array<("appStoreReviewDetail")>; }; };
    output: Schemas["AppStoreReviewAttachmentsResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_appPreviewSets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentLocalizationAppPreviewSetsLinkagesResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_appPreviewSets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[previewType]"?: Array<("IPHONE_67" | "IPHONE_61" | "IPHONE_65" | "IPHONE_58" | "IPHONE_55" | "IPHONE_47" | "IPHONE_40" | "IPHONE_35" | "IPAD_PRO_3GEN_129" | "IPAD_PRO_3GEN_11" | "IPAD_PRO_129" | "IPAD_105" | "IPAD_97" | "DESKTOP" | "APPLE_TV" | "APPLE_VISION_PRO")>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appCustomProductPageLocalization]"?: Array<string>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appPreviews]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "previewFrameTimeCode" | "mimeType" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appPreviewSet")>; "limit"?: number; "include"?: Array<("appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "limit[appPreviews]"?: number; }; };
    output: Schemas["AppPreviewSetsResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_appScreenshotSets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentLocalizationAppScreenshotSetsLinkagesResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_appScreenshotSets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[screenshotDisplayType]"?: Array<("APP_IPHONE_67" | "APP_IPHONE_61" | "APP_IPHONE_65" | "APP_IPHONE_58" | "APP_IPHONE_55" | "APP_IPHONE_47" | "APP_IPHONE_40" | "APP_IPHONE_35" | "APP_IPAD_PRO_3GEN_129" | "APP_IPAD_PRO_3GEN_11" | "APP_IPAD_PRO_129" | "APP_IPAD_105" | "APP_IPAD_97" | "APP_DESKTOP" | "APP_WATCH_ULTRA" | "APP_WATCH_SERIES_10" | "APP_WATCH_SERIES_7" | "APP_WATCH_SERIES_4" | "APP_WATCH_SERIES_3" | "APP_APPLE_TV" | "APP_APPLE_VISION_PRO" | "IMESSAGE_APP_IPHONE_67" | "IMESSAGE_APP_IPHONE_61" | "IMESSAGE_APP_IPHONE_65" | "IMESSAGE_APP_IPHONE_58" | "IMESSAGE_APP_IPHONE_55" | "IMESSAGE_APP_IPHONE_47" | "IMESSAGE_APP_IPHONE_40" | "IMESSAGE_APP_IPAD_PRO_3GEN_129" | "IMESSAGE_APP_IPAD_PRO_3GEN_11" | "IMESSAGE_APP_IPAD_PRO_129" | "IMESSAGE_APP_IPAD_105" | "IMESSAGE_APP_IPAD_97")>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appCustomProductPageLocalization]"?: Array<string>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "appScreenshotSet")>; "limit"?: number; "include"?: Array<("appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "limit[appScreenshots]"?: number; }; };
    output: Schemas["AppScreenshotSetsResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_placements_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentLocalizationPlacementsLinkagesResponse"];
  };
  "appStoreVersionExperimentTreatmentLocalizations_placements_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[placementType]"?: Array<("APP_SCREENSHOT" | "IMESSAGE_APP_SCREENSHOT" | "APP_PREVIEW" | "PRODUCT_PAGE_HEADER_ASSET" | "APP_STORE_SEARCH_RESULTS_ASSET" | "SEARCH_RESULTS_ADS_ASSET" | "TODAY_TAB_ADS_ASSET" | "EVENT_CARD_ASSET" | "EVENT_DETAILS_PAGE_ASSET" | "RETENTION_MESSAGE_ASSET")>; "filter[placementGroup]"?: Array<string>; "filter[state]"?: Array<("ASSET_PROCESSING" | "FAILED" | "PARENT_PREPARE_FOR_SUBMISSION" | "PARENT_READY_FOR_REVIEW" | "PARENT_WAITING_FOR_REVIEW" | "PARENT_IN_REVIEW" | "PARENT_APPROVED")>; "filter[image]"?: Array<string>; "filter[video]"?: Array<string>; "filter[appEventLocalization]"?: Array<string>; "filter[appStoreVersionLocalization]"?: Array<string>; "filter[appCustomProductPageLocalization]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate" | "lastModifiedDate" | "-lastModifiedDate" | "placementGroupPosition" | "-placementGroupPosition")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "limit"?: number; "include"?: Array<("image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; }; };
    output: Schemas["AppAssetLibraryPlacementsResponse"];
  };
  "appStoreVersionExperimentTreatments_appStoreVersionExperimentTreatmentLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentAppStoreVersionExperimentTreatmentLocalizationsLinkagesResponse"];
  };
  "appStoreVersionExperimentTreatments_appStoreVersionExperimentTreatmentLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[locale]"?: Array<string>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "limit"?: number; "include"?: Array<("appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "limit[appScreenshotSets]"?: number; "limit[appPreviewSets]"?: number; "limit[placements]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentLocalizationsResponse"];
  };
  "appStoreVersionExperimentsV2_appStoreVersionExperimentTreatments_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionExperimentV2AppStoreVersionExperimentTreatmentsLinkagesResponse"];
  };
  "appStoreVersionExperimentsV2_appStoreVersionExperimentTreatments_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "limit"?: number; "include"?: Array<("appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "limit[appStoreVersionExperimentTreatmentLocalizations]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentsResponse"];
  };
  "appStoreVersionExperiments_appStoreVersionExperimentTreatments_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionExperimentAppStoreVersionExperimentTreatmentsLinkagesResponse"];
  };
  "appStoreVersionExperiments_appStoreVersionExperimentTreatments_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "limit"?: number; "include"?: Array<("appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "limit[appStoreVersionExperimentTreatmentLocalizations]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentTreatmentsResponse"];
  };
  "appStoreVersionLocalizations_appPreviewSets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionLocalizationAppPreviewSetsLinkagesResponse"];
  };
  "appStoreVersionLocalizations_appPreviewSets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[previewType]"?: Array<("IPHONE_67" | "IPHONE_61" | "IPHONE_65" | "IPHONE_58" | "IPHONE_55" | "IPHONE_47" | "IPHONE_40" | "IPHONE_35" | "IPAD_PRO_3GEN_129" | "IPAD_PRO_3GEN_11" | "IPAD_PRO_129" | "IPAD_105" | "IPAD_97" | "DESKTOP" | "APPLE_TV" | "APPLE_VISION_PRO")>; "filter[appCustomProductPageLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appPreviews]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "previewFrameTimeCode" | "mimeType" | "videoUrl" | "previewFrameImage" | "previewImage" | "uploadOperations" | "assetDeliveryState" | "videoDeliveryState" | "appPreviewSet")>; "limit"?: number; "include"?: Array<("appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "limit[appPreviews]"?: number; }; };
    output: Schemas["AppPreviewSetsResponse"];
  };
  "appStoreVersionLocalizations_appScreenshotSets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionLocalizationAppScreenshotSetsLinkagesResponse"];
  };
  "appStoreVersionLocalizations_appScreenshotSets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[screenshotDisplayType]"?: Array<("APP_IPHONE_67" | "APP_IPHONE_61" | "APP_IPHONE_65" | "APP_IPHONE_58" | "APP_IPHONE_55" | "APP_IPHONE_47" | "APP_IPHONE_40" | "APP_IPHONE_35" | "APP_IPAD_PRO_3GEN_129" | "APP_IPAD_PRO_3GEN_11" | "APP_IPAD_PRO_129" | "APP_IPAD_105" | "APP_IPAD_97" | "APP_DESKTOP" | "APP_WATCH_ULTRA" | "APP_WATCH_SERIES_10" | "APP_WATCH_SERIES_7" | "APP_WATCH_SERIES_4" | "APP_WATCH_SERIES_3" | "APP_APPLE_TV" | "APP_APPLE_VISION_PRO" | "IMESSAGE_APP_IPHONE_67" | "IMESSAGE_APP_IPHONE_61" | "IMESSAGE_APP_IPHONE_65" | "IMESSAGE_APP_IPHONE_58" | "IMESSAGE_APP_IPHONE_55" | "IMESSAGE_APP_IPHONE_47" | "IMESSAGE_APP_IPHONE_40" | "IMESSAGE_APP_IPAD_PRO_3GEN_129" | "IMESSAGE_APP_IPAD_PRO_3GEN_11" | "IMESSAGE_APP_IPAD_PRO_129" | "IMESSAGE_APP_IPAD_105" | "IMESSAGE_APP_IPAD_97")>; "filter[appCustomProductPageLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[appScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "appScreenshotSet")>; "limit"?: number; "include"?: Array<("appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "limit[appScreenshots]"?: number; }; };
    output: Schemas["AppScreenshotSetsResponse"];
  };
  "appStoreVersionLocalizations_placements_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionLocalizationPlacementsLinkagesResponse"];
  };
  "appStoreVersionLocalizations_placements_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[placementType]"?: Array<("APP_SCREENSHOT" | "IMESSAGE_APP_SCREENSHOT" | "APP_PREVIEW" | "PRODUCT_PAGE_HEADER_ASSET" | "APP_STORE_SEARCH_RESULTS_ASSET" | "SEARCH_RESULTS_ADS_ASSET" | "TODAY_TAB_ADS_ASSET" | "EVENT_CARD_ASSET" | "EVENT_DETAILS_PAGE_ASSET" | "RETENTION_MESSAGE_ASSET")>; "filter[placementGroup]"?: Array<string>; "filter[state]"?: Array<("ASSET_PROCESSING" | "FAILED" | "PARENT_PREPARE_FOR_SUBMISSION" | "PARENT_READY_FOR_REVIEW" | "PARENT_WAITING_FOR_REVIEW" | "PARENT_IN_REVIEW" | "PARENT_APPROVED")>; "filter[image]"?: Array<string>; "filter[video]"?: Array<string>; "filter[appEventLocalization]"?: Array<string>; "filter[appCustomProductPageLocalization]"?: Array<string>; "filter[appStoreVersionExperimentTreatmentLocalization]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate" | "lastModifiedDate" | "-lastModifiedDate" | "placementGroupPosition" | "-placementGroupPosition")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "limit"?: number; "include"?: Array<("image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; }; };
    output: Schemas["AppAssetLibraryPlacementsResponse"];
  };
  "appStoreVersionLocalizations_searchKeywords_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionLocalizationSearchKeywordsLinkagesResponse"];
  };
  "appStoreVersionLocalizations_searchKeywords_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionLocalizationSearchKeywordsLinkagesRequest"]; };
    output: void;
  };
  "appStoreVersionLocalizations_searchKeywords_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionLocalizationSearchKeywordsLinkagesRequest"]; };
    output: void;
  };
  "appStoreVersionLocalizations_searchKeywords_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<string>; "filter[locale]"?: Array<string>; "fields[appKeywords]"?: Array<string>; "limit"?: number; }; };
    output: Schemas["AppKeywordsResponse"];
  };
  "appStoreVersions_alternativeDistributionPackage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppStoreVersionAlternativeDistributionPackageLinkageResponse"];
  };
  "appStoreVersions_alternativeDistributionPackage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "fields[alternativeDistributionPackageVersions]"?: Array<("url" | "urlExpirationDate" | "version" | "fileChecksum" | "state" | "variants" | "deltas" | "alternativeDistributionPackage")>; "include"?: Array<("versions")>; "limit[versions]"?: number; }; };
    output: Schemas["AlternativeDistributionPackageResponse"];
  };
  "appStoreVersions_appClipDefaultExperience_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppStoreVersionAppClipDefaultExperienceLinkageResponse"];
  };
  "appStoreVersions_appClipDefaultExperience_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionAppClipDefaultExperienceLinkageRequest"]; };
    output: void;
  };
  "appStoreVersions_appClipDefaultExperience_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appClipDefaultExperienceLocalizations]"?: Array<("locale" | "subtitle" | "appClipDefaultExperience" | "appClipHeaderImage")>; "fields[appClipAppStoreReviewDetails]"?: Array<("invocationUrls" | "appClipDefaultExperience")>; "include"?: Array<("appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "limit[appClipDefaultExperienceLocalizations]"?: number; }; };
    output: Schemas["AppClipDefaultExperienceResponse"];
  };
  "appStoreVersions_appStoreReviewDetail_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppStoreVersionAppStoreReviewDetailLinkageResponse"];
  };
  "appStoreVersions_appStoreReviewDetail_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appStoreReviewAttachments]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreReviewDetail")>; "include"?: Array<("appStoreVersion" | "appStoreReviewAttachments")>; "limit[appStoreReviewAttachments]"?: number; }; };
    output: Schemas["AppStoreReviewDetailResponse"];
  };
  "appStoreVersions_appStoreVersionExperiments_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionAppStoreVersionExperimentsLinkagesResponse"];
  };
  "appStoreVersions_appStoreVersionExperiments_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[state]"?: Array<("PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REJECTED" | "COMPLETED" | "STOPPED")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "limit"?: number; "include"?: Array<("appStoreVersion" | "appStoreVersionExperimentTreatments")>; "limit[appStoreVersionExperimentTreatments]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentsResponse"];
  };
  "appStoreVersions_appStoreVersionExperimentsV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionAppStoreVersionExperimentsV2LinkagesResponse"];
  };
  "appStoreVersions_appStoreVersionExperimentsV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[state]"?: Array<("PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REJECTED" | "COMPLETED" | "STOPPED")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "platform" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "limit"?: number; "include"?: Array<("app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "limit[controlVersions]"?: number; "limit[appStoreVersionExperimentTreatments]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentsV2Response"];
  };
  "appStoreVersions_appStoreVersionLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionAppStoreVersionLocalizationsLinkagesResponse"];
  };
  "appStoreVersions_appStoreVersionLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[locale]"?: Array<string>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appScreenshotSets]"?: Array<("screenshotDisplayType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appScreenshots")>; "fields[appPreviewSets]"?: Array<("previewType" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "appPreviews")>; "fields[appKeywords]"?: Array<string>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "limit"?: number; "include"?: Array<("appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "limit[appScreenshotSets]"?: number; "limit[appPreviewSets]"?: number; "limit[searchKeywords]"?: number; "limit[placements]"?: number; }; };
    output: Schemas["AppStoreVersionLocalizationsResponse"];
  };
  "appStoreVersions_appStoreVersionPhasedRelease_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppStoreVersionAppStoreVersionPhasedReleaseLinkageResponse"];
  };
  "appStoreVersions_appStoreVersionPhasedRelease_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionPhasedReleases]"?: Array<("phasedReleaseState" | "startDate" | "totalPauseDuration" | "currentDayNumber")>; }; };
    output: Schemas["AppStoreVersionPhasedReleaseWithoutIncludesResponse"];
  };
  "appStoreVersions_appStoreVersionSubmission_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppStoreVersionAppStoreVersionSubmissionLinkageResponse"];
  };
  "appStoreVersions_appStoreVersionSubmission_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersionSubmissions]"?: Array<("appStoreVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "include"?: Array<("appStoreVersion")>; }; };
    output: Schemas["AppStoreVersionSubmissionResponse"];
  };
  "appStoreVersions_build_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppStoreVersionBuildLinkageResponse"];
  };
  "appStoreVersions_build_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppStoreVersionBuildLinkageRequest"]; };
    output: void;
  };
  "appStoreVersions_build_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; }; };
    output: Schemas["BuildWithoutIncludesResponse"];
  };
  "appStoreVersions_customerReviews_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppStoreVersionCustomerReviewsLinkagesResponse"];
  };
  "appStoreVersions_customerReviews_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<("ABW" | "AFG" | "AGO" | "AIA" | "ALB" | "AND" | "ANT" | "ARE" | "ARG" | "ARM" | "ASM" | "ATG" | "AUS" | "AUT" | "AZE" | "BDI" | "BEL" | "BEN" | "BES" | "BFA" | "BGD" | "BGR" | "BHR" | "BHS" | "BIH" | "BLR" | "BLZ" | "BMU" | "BOL" | "BRA" | "BRB" | "BRN" | "BTN" | "BWA" | "CAF" | "CAN" | "CHE" | "CHL" | "CHN" | "CIV" | "CMR" | "COD" | "COG" | "COK" | "COL" | "COM" | "CPV" | "CRI" | "CUB" | "CUW" | "CXR" | "CYM" | "CYP" | "CZE" | "DEU" | "DJI" | "DMA" | "DNK" | "DOM" | "DZA" | "ECU" | "EGY" | "ERI" | "ESP" | "EST" | "ETH" | "FIN" | "FJI" | "FLK" | "FRA" | "FRO" | "FSM" | "GAB" | "GBR" | "GEO" | "GGY" | "GHA" | "GIB" | "GIN" | "GLP" | "GMB" | "GNB" | "GNQ" | "GRC" | "GRD" | "GRL" | "GTM" | "GUF" | "GUM" | "GUY" | "HKG" | "HND" | "HRV" | "HTI" | "HUN" | "IDN" | "IMN" | "IND" | "IRL" | "IRQ" | "ISL" | "ISR" | "ITA" | "JAM" | "JEY" | "JOR" | "JPN" | "KAZ" | "KEN" | "KGZ" | "KHM" | "KIR" | "KNA" | "KOR" | "KWT" | "LAO" | "LBN" | "LBR" | "LBY" | "LCA" | "LIE" | "LKA" | "LSO" | "LTU" | "LUX" | "LVA" | "MAC" | "MAR" | "MCO" | "MDA" | "MDG" | "MDV" | "MEX" | "MHL" | "MKD" | "MLI" | "MLT" | "MMR" | "MNE" | "MNG" | "MNP" | "MOZ" | "MRT" | "MSR" | "MTQ" | "MUS" | "MWI" | "MYS" | "MYT" | "NAM" | "NCL" | "NER" | "NFK" | "NGA" | "NIC" | "NIU" | "NLD" | "NOR" | "NPL" | "NRU" | "NZL" | "OMN" | "PAK" | "PAN" | "PER" | "PHL" | "PLW" | "PNG" | "POL" | "PRI" | "PRT" | "PRY" | "PSE" | "PYF" | "QAT" | "REU" | "ROU" | "RUS" | "RWA" | "SAU" | "SEN" | "SGP" | "SHN" | "SLB" | "SLE" | "SLV" | "SMR" | "SOM" | "SPM" | "SRB" | "SSD" | "STP" | "SUR" | "SVK" | "SVN" | "SWE" | "SWZ" | "SXM" | "SYC" | "TCA" | "TCD" | "TGO" | "THA" | "TJK" | "TKM" | "TLS" | "TON" | "TTO" | "TUN" | "TUR" | "TUV" | "TWN" | "TZA" | "UGA" | "UKR" | "UMI" | "URY" | "USA" | "UZB" | "VAT" | "VCT" | "VEN" | "VGB" | "VIR" | "VNM" | "VUT" | "WLF" | "WSM" | "XKS" | "YEM" | "ZAF" | "ZMB" | "ZWE")>; "filter[rating]"?: Array<string>; "filter[reviewTerritory]"?: Array<string>; "exists[publishedResponse]"?: boolean; "sort"?: Array<("rating" | "-rating" | "createdDate" | "-createdDate")>; "fields[customerReviews]"?: Array<("rating" | "title" | "body" | "reviewerNickname" | "createdDate" | "territory" | "response" | "reviewTerritory")>; "fields[customerReviewResponses]"?: Array<("responseBody" | "lastModifiedDate" | "state" | "review")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("response" | "reviewTerritory")>; }; };
    output: Schemas["CustomerReviewsResponse"];
  };
  "appStoreVersions_gameCenterAppVersion_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppStoreVersionGameCenterAppVersionLinkageResponse"];
  };
  "appStoreVersions_gameCenterAppVersion_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "include"?: Array<("compatibilityVersions" | "appStoreVersion")>; "limit[compatibilityVersions]"?: number; }; };
    output: Schemas["GameCenterAppVersionResponse"];
  };
  "appStoreVersions_routingAppCoverage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppStoreVersionRoutingAppCoverageLinkageResponse"];
  };
  "appStoreVersions_routingAppCoverage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[routingAppCoverages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "include"?: Array<("appStoreVersion")>; }; };
    output: Schemas["RoutingAppCoverageResponse"];
  };
  "appTags_territories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppTagTerritoriesLinkagesResponse"];
  };
  "appTags_territories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[territories]"?: Array<("currency")>; "limit"?: number; }; };
    output: Schemas["TerritoriesResponse"];
  };
  "apps_accessibilityDeclarations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAccessibilityDeclarationsLinkagesResponse"];
  };
  "apps_accessibilityDeclarations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[deviceFamily]"?: Array<("IPHONE" | "IPAD" | "APPLE_TV" | "APPLE_WATCH" | "MAC" | "VISION")>; "filter[state]"?: Array<("DRAFT" | "PUBLISHED" | "REPLACED")>; "fields[accessibilityDeclarations]"?: Array<("deviceFamily" | "state" | "supportsAudioDescriptions" | "supportsCaptions" | "supportsDarkInterface" | "supportsDifferentiateWithoutColorAlone" | "supportsLargerText" | "supportsReducedMotion" | "supportsSufficientContrast" | "supportsVoiceControl" | "supportsVoiceover")>; "limit"?: number; }; };
    output: Schemas["AccessibilityDeclarationsResponse"];
  };
  "apps_alternativeDistributionKey_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppAlternativeDistributionKeyLinkageResponse"];
  };
  "apps_alternativeDistributionKey_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[alternativeDistributionKeys]"?: Array<("publicKey")>; }; };
    output: Schemas["AlternativeDistributionKeyResponse"];
  };
  "apps_analyticsReportRequests_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAnalyticsReportRequestsLinkagesResponse"];
  };
  "apps_analyticsReportRequests_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[accessType]"?: Array<("ONE_TIME_SNAPSHOT" | "ONGOING")>; "fields[analyticsReportRequests]"?: Array<("accessType" | "stoppedDueToInactivity" | "reports")>; "fields[analyticsReports]"?: Array<("name" | "category" | "instances")>; "limit"?: number; "include"?: Array<("reports")>; "limit[reports]"?: number; }; };
    output: Schemas["AnalyticsReportRequestsResponse"];
  };
  "apps_androidToIosAppMappingDetails_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAndroidToIosAppMappingDetailsLinkagesResponse"];
  };
  "apps_androidToIosAppMappingDetails_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[androidToIosAppMappingDetails]"?: Array<("packageName" | "appSigningKeyPublicCertificateSha256Fingerprints")>; "limit"?: number; }; };
    output: Schemas["AndroidToIosAppMappingDetailsResponse"];
  };
  "apps_appAvailabilityV2_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppAppAvailabilityV2LinkageResponse"];
  };
  "apps_appAvailabilityV2_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appAvailabilities]"?: Array<("availableInNewTerritories" | "territoryAvailabilities")>; "fields[territoryAvailabilities]"?: Array<("available" | "releaseDate" | "preOrderEnabled" | "preOrderPublishDate" | "contentStatuses" | "territory")>; "include"?: Array<("territoryAvailabilities")>; "limit[territoryAvailabilities]"?: number; }; };
    output: Schemas["AppAvailabilityV2Response"];
  };
  "apps_appClips_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppClipsLinkagesResponse"];
  };
  "apps_appClips_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[bundleId]"?: Array<string>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "limit"?: number; "include"?: Array<("app" | "appClipDefaultExperiences")>; "limit[appClipDefaultExperiences]"?: number; }; };
    output: Schemas["AppClipsResponse"];
  };
  "apps_appCustomProductPages_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppCustomProductPagesLinkagesResponse"];
  };
  "apps_appCustomProductPages_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[visible]"?: Array<string>; "fields[appCustomProductPages]"?: Array<("name" | "url" | "visible" | "app" | "appCustomProductPageVersions")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appCustomProductPageVersions]"?: Array<("version" | "state" | "deepLink" | "appCustomProductPage" | "appCustomProductPageLocalizations")>; "limit"?: number; "include"?: Array<("app" | "appCustomProductPageVersions")>; "limit[appCustomProductPageVersions]"?: number; }; };
    output: Schemas["AppCustomProductPagesResponse"];
  };
  "apps_appEncryptionDeclarations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppEncryptionDeclarationsLinkagesResponse"];
  };
  "apps_appEncryptionDeclarations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[builds]"?: Array<string>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[appEncryptionDeclarationDocuments]"?: Array<("fileSize" | "fileName" | "assetToken" | "downloadUrl" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState")>; "limit"?: number; "include"?: Array<("app" | "builds" | "appEncryptionDeclarationDocument")>; "limit[builds]"?: number; }; };
    output: Schemas["AppEncryptionDeclarationsResponse"];
  };
  "apps_appEvents_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppEventsLinkagesResponse"];
  };
  "apps_appEvents_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[eventState]"?: Array<("DRAFT" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "REJECTED" | "ACCEPTED" | "APPROVED" | "PUBLISHED" | "PAST" | "ARCHIVED")>; "filter[id]"?: Array<string>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "limit"?: number; "include"?: Array<("localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["AppEventsResponse"];
  };
  "apps_appInfos_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppInfosLinkagesResponse"];
  };
  "apps_appInfos_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[appInfos]"?: Array<("appStoreState" | "state" | "appStoreAgeRating" | "australiaAgeRating" | "brazilAgeRating" | "brazilAgeRatingV2" | "franceAgeRating" | "koreaAgeRating" | "app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo" | "territoryAgeRatings")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[ageRatingDeclarations]"?: Array<("advertising" | "alcoholTobaccoOrDrugUseOrReferences" | "contests" | "datingAndRelationships" | "gambling" | "gamblingSimulated" | "gunsOrOtherWeapons" | "healthOrWellnessTopics" | "kidsAgeBand" | "lootBox" | "medicalOrTreatmentInformation" | "messagingAndChat" | "parentalControls" | "profanityOrCrudeHumor" | "ageAssurance" | "sexualContentGraphicAndNudity" | "sexualContentOrNudity" | "sharedLocation" | "socialMedia" | "socialMediaAgeRestricted" | "horrorOrFearThemes" | "matureOrSuggestiveThemes" | "unrestrictedWebAccess" | "userGeneratedContent" | "violenceCartoonOrFantasy" | "violenceRealisticProlongedGraphicOrSadistic" | "violenceRealistic" | "ageRatingOverride" | "ageRatingOverrideV2" | "koreaAgeRatingOverride" | "gracRatingClassificationNumber" | "developerAgeRatingInfoUrl")>; "fields[appInfoLocalizations]"?: Array<("locale" | "name" | "subtitle" | "privacyPolicyUrl" | "privacyChoicesUrl" | "privacyPolicyText" | "appInfo")>; "fields[appCategories]"?: Array<("platforms" | "subcategories" | "parent")>; "limit"?: number; "include"?: Array<("app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo")>; "limit[appInfoLocalizations]"?: number; }; };
    output: Schemas["AppInfosResponse"];
  };
  "apps_appPricePoints_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppPricePointsLinkagesResponse"];
  };
  "apps_appPricePoints_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[appPricePoints]"?: Array<("customerPrice" | "proceeds" | "app" | "equalizations" | "territory")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("app" | "territory")>; }; };
    output: Schemas["AppPricePointsV3Response"];
  };
  "apps_appPriceSchedule_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppAppPriceScheduleLinkageResponse"];
  };
  "apps_appPriceSchedule_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appPriceSchedules]"?: Array<("app" | "baseTerritory" | "manualPrices" | "automaticPrices")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[territories]"?: Array<("currency")>; "fields[appPrices]"?: Array<("manual" | "startDate" | "endDate" | "appPricePoint" | "territory")>; "include"?: Array<("app" | "baseTerritory" | "manualPrices" | "automaticPrices")>; "limit[manualPrices]"?: number; "limit[automaticPrices]"?: number; }; };
    output: Schemas["AppPriceScheduleResponse"];
  };
  "apps_appStoreVersionExperimentsV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppStoreVersionExperimentsV2LinkagesResponse"];
  };
  "apps_appStoreVersionExperimentsV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[state]"?: Array<("PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REJECTED" | "COMPLETED" | "STOPPED")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "platform" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appStoreVersionExperimentTreatments]"?: Array<("name" | "appIcon" | "appIconName" | "promotedDate" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appStoreVersionExperimentTreatmentLocalizations")>; "limit"?: number; "include"?: Array<("app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "limit[controlVersions]"?: number; "limit[appStoreVersionExperimentTreatments]"?: number; }; };
    output: Schemas["AppStoreVersionExperimentsV2Response"];
  };
  "apps_appStoreVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppStoreVersionsLinkagesResponse"];
  };
  "apps_appStoreVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[versionString]"?: Array<string>; "filter[appStoreState]"?: Array<("ACCEPTED" | "DEVELOPER_REMOVED_FROM_SALE" | "DEVELOPER_REJECTED" | "IN_REVIEW" | "INVALID_BINARY" | "METADATA_REJECTED" | "PENDING_APPLE_RELEASE" | "PENDING_CONTRACT" | "PENDING_DEVELOPER_RELEASE" | "PREPARE_FOR_SUBMISSION" | "PREORDER_READY_FOR_SALE" | "PROCESSING_FOR_APP_STORE" | "READY_FOR_REVIEW" | "READY_FOR_SALE" | "REJECTED" | "REMOVED_FROM_SALE" | "WAITING_FOR_EXPORT_COMPLIANCE" | "WAITING_FOR_REVIEW" | "REPLACED_WITH_NEW_VERSION" | "NOT_APPLICABLE")>; "filter[appVersionState]"?: Array<("ACCEPTED" | "DEVELOPER_REJECTED" | "IN_REVIEW" | "INVALID_BINARY" | "METADATA_REJECTED" | "PENDING_APPLE_RELEASE" | "PENDING_DEVELOPER_RELEASE" | "PREPARE_FOR_SUBMISSION" | "PROCESSING_FOR_DISTRIBUTION" | "READY_FOR_DISTRIBUTION" | "READY_FOR_REVIEW" | "REJECTED" | "REPLACED_WITH_NEW_VERSION" | "WAITING_FOR_EXPORT_COMPLIANCE" | "WAITING_FOR_REVIEW")>; "filter[id]"?: Array<string>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[appStoreVersionPhasedReleases]"?: Array<("phasedReleaseState" | "startDate" | "totalPauseDuration" | "currentDayNumber")>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[routingAppCoverages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreVersion")>; "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "fields[appStoreVersionSubmissions]"?: Array<("appStoreVersion")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "limit"?: number; "include"?: Array<("app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "alternativeDistributionPackage")>; "limit[appStoreVersionLocalizations]"?: number; "limit[appStoreVersionExperiments]"?: number; "limit[appStoreVersionExperimentsV2]"?: number; }; };
    output: Schemas["AppStoreVersionsResponse"];
  };
  "apps_appTags_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppAppTagsLinkagesResponse"];
  };
  "apps_appTags_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[visibleInAppStore]"?: Array<string>; "sort"?: Array<("name" | "-name")>; "fields[appTags]"?: Array<("name" | "visibleInAppStore" | "territories")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territories")>; "limit[territories]"?: number; }; };
    output: Schemas["AppTagsResponse"];
  };
  "apps_assetLibrary_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppAssetLibraryLinkageResponse"];
  };
  "apps_assetLibrary_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appAssetLibraries]"?: Array<("images" | "videos")>; }; };
    output: Schemas["AppAssetLibraryResponse"];
  };
  "apps_backgroundAssets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppBackgroundAssetsLinkagesResponse"];
  };
  "apps_backgroundAssets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[archived]"?: Array<string>; "filter[assetPackIdentifier]"?: Array<string>; "filter[versions.locale]"?: Array<string>; "filter[versions.platforms]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "sort"?: Array<("assetPackIdentifier" | "-assetPackIdentifier" | "createdDate" | "-createdDate")>; "fields[backgroundAssets]"?: Array<("archived" | "assetPackIdentifier" | "createdDate" | "usedBytes" | "app" | "versions" | "appStoreVersion" | "internalBetaVersion" | "externalBetaVersion")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[backgroundAssetVersions]"?: Array<("createdDate" | "platforms" | "state" | "stateDetails" | "version" | "locale" | "backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile" | "backgroundAssetUploadFiles")>; "limit"?: number; "include"?: Array<("app" | "appStoreVersion" | "internalBetaVersion" | "externalBetaVersion")>; }; };
    output: Schemas["BackgroundAssetsResponse"];
  };
  "apps_betaAppLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppBetaAppLocalizationsLinkagesResponse"];
  };
  "apps_betaAppLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaAppLocalizations]"?: Array<("feedbackEmail" | "marketingUrl" | "privacyPolicyUrl" | "tvOsPrivacyPolicy" | "description" | "locale" | "app")>; "limit"?: number; }; };
    output: Schemas["BetaAppLocalizationsWithoutIncludesResponse"];
  };
  "apps_betaAppReviewDetail_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppBetaAppReviewDetailLinkageResponse"];
  };
  "apps_betaAppReviewDetail_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaAppReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "app")>; }; };
    output: Schemas["BetaAppReviewDetailWithoutIncludesResponse"];
  };
  "apps_betaFeedbackCrashSubmissions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppBetaFeedbackCrashSubmissionsLinkagesResponse"];
  };
  "apps_betaFeedbackCrashSubmissions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[deviceModel]"?: Array<string>; "filter[osVersion]"?: Array<string>; "filter[appPlatform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[devicePlatform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[build]"?: Array<string>; "filter[build.preReleaseVersion]"?: Array<string>; "filter[tester]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate")>; "fields[betaFeedbackCrashSubmissions]"?: Array<("createdDate" | "comment" | "email" | "deviceModel" | "osVersion" | "locale" | "timeZone" | "architecture" | "connectionType" | "pairedAppleWatch" | "appUptimeInMilliseconds" | "diskBytesAvailable" | "diskBytesTotal" | "batteryPercentage" | "screenWidthInPoints" | "screenHeightInPoints" | "appPlatform" | "devicePlatform" | "deviceFamily" | "buildBundleId" | "crashLog" | "build" | "tester")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "limit"?: number; "include"?: Array<("build" | "tester")>; }; };
    output: Schemas["BetaFeedbackCrashSubmissionsResponse"];
  };
  "apps_betaFeedbackScreenshotSubmissions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppBetaFeedbackScreenshotSubmissionsLinkagesResponse"];
  };
  "apps_betaFeedbackScreenshotSubmissions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[deviceModel]"?: Array<string>; "filter[osVersion]"?: Array<string>; "filter[appPlatform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[devicePlatform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[build]"?: Array<string>; "filter[build.preReleaseVersion]"?: Array<string>; "filter[tester]"?: Array<string>; "sort"?: Array<("createdDate" | "-createdDate")>; "fields[betaFeedbackScreenshotSubmissions]"?: Array<("createdDate" | "comment" | "email" | "deviceModel" | "osVersion" | "locale" | "timeZone" | "architecture" | "connectionType" | "pairedAppleWatch" | "appUptimeInMilliseconds" | "diskBytesAvailable" | "diskBytesTotal" | "batteryPercentage" | "screenWidthInPoints" | "screenHeightInPoints" | "appPlatform" | "devicePlatform" | "deviceFamily" | "buildBundleId" | "screenshots" | "build" | "tester")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "limit"?: number; "include"?: Array<("build" | "tester")>; }; };
    output: Schemas["BetaFeedbackScreenshotSubmissionsResponse"];
  };
  "apps_betaGroups_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppBetaGroupsLinkagesResponse"];
  };
  "apps_betaGroups_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "limit"?: number; }; };
    output: Schemas["BetaGroupsWithoutIncludesResponse"];
  };
  "apps_betaLicenseAgreement_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppBetaLicenseAgreementLinkageResponse"];
  };
  "apps_betaLicenseAgreement_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaLicenseAgreements]"?: Array<("agreementText" | "app")>; }; };
    output: Schemas["BetaLicenseAgreementWithoutIncludesResponse"];
  };
  "apps_betaTesters_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppBetaTestersLinkagesRequest"]; };
    output: void;
  };
  "apps_buildUploads_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppBuildUploadsLinkagesResponse"];
  };
  "apps_buildUploads_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[cfBundleShortVersionString]"?: Array<string>; "filter[cfBundleVersion]"?: Array<string>; "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[state]"?: Array<string>; "sort"?: Array<("cfBundleVersion" | "-cfBundleVersion" | "uploadedDate" | "-uploadedDate")>; "fields[buildUploads]"?: Array<("cfBundleShortVersionString" | "cfBundleVersion" | "createdDate" | "state" | "platform" | "uploadedDate" | "build" | "assetFile" | "assetDescriptionFile" | "assetSpiFile" | "buildUploadFiles")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[buildUploadFiles]"?: Array<("assetDeliveryState" | "assetToken" | "assetType" | "fileName" | "fileSize" | "sourceFileChecksums" | "uploadOperations" | "uti")>; "limit"?: number; "include"?: Array<("build" | "assetFile" | "assetDescriptionFile" | "assetSpiFile")>; }; };
    output: Schemas["BuildUploadsResponse"];
  };
  "apps_builds_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppBuildsLinkagesResponse"];
  };
  "apps_builds_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "limit"?: number; }; };
    output: Schemas["BuildsWithoutIncludesResponse"];
  };
  "apps_ciProduct_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppCiProductLinkageResponse"];
  };
  "apps_ciProduct_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[bundleIds]"?: Array<("name" | "platform" | "identifier" | "seedId" | "profiles" | "bundleIdCapabilities" | "app")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "include"?: Array<("app" | "bundleId" | "primaryRepositories")>; "limit[primaryRepositories]"?: number; }; };
    output: Schemas["CiProductResponse"];
  };
  "apps_customerReviewSummarizations_getToManyRelated": {
    input: { path: { "id": string; }; query: { "filter[platform]": Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[territory]"?: Array<string>; "fields[customerReviewSummarizations]"?: Array<("createdDate" | "locale" | "platform" | "text" | "territory")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territory")>; }; };
    output: Schemas["CustomerReviewSummarizationsResponse"];
  };
  "apps_customerReviews_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppCustomerReviewsLinkagesResponse"];
  };
  "apps_customerReviews_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<("ABW" | "AFG" | "AGO" | "AIA" | "ALB" | "AND" | "ANT" | "ARE" | "ARG" | "ARM" | "ASM" | "ATG" | "AUS" | "AUT" | "AZE" | "BDI" | "BEL" | "BEN" | "BES" | "BFA" | "BGD" | "BGR" | "BHR" | "BHS" | "BIH" | "BLR" | "BLZ" | "BMU" | "BOL" | "BRA" | "BRB" | "BRN" | "BTN" | "BWA" | "CAF" | "CAN" | "CHE" | "CHL" | "CHN" | "CIV" | "CMR" | "COD" | "COG" | "COK" | "COL" | "COM" | "CPV" | "CRI" | "CUB" | "CUW" | "CXR" | "CYM" | "CYP" | "CZE" | "DEU" | "DJI" | "DMA" | "DNK" | "DOM" | "DZA" | "ECU" | "EGY" | "ERI" | "ESP" | "EST" | "ETH" | "FIN" | "FJI" | "FLK" | "FRA" | "FRO" | "FSM" | "GAB" | "GBR" | "GEO" | "GGY" | "GHA" | "GIB" | "GIN" | "GLP" | "GMB" | "GNB" | "GNQ" | "GRC" | "GRD" | "GRL" | "GTM" | "GUF" | "GUM" | "GUY" | "HKG" | "HND" | "HRV" | "HTI" | "HUN" | "IDN" | "IMN" | "IND" | "IRL" | "IRQ" | "ISL" | "ISR" | "ITA" | "JAM" | "JEY" | "JOR" | "JPN" | "KAZ" | "KEN" | "KGZ" | "KHM" | "KIR" | "KNA" | "KOR" | "KWT" | "LAO" | "LBN" | "LBR" | "LBY" | "LCA" | "LIE" | "LKA" | "LSO" | "LTU" | "LUX" | "LVA" | "MAC" | "MAR" | "MCO" | "MDA" | "MDG" | "MDV" | "MEX" | "MHL" | "MKD" | "MLI" | "MLT" | "MMR" | "MNE" | "MNG" | "MNP" | "MOZ" | "MRT" | "MSR" | "MTQ" | "MUS" | "MWI" | "MYS" | "MYT" | "NAM" | "NCL" | "NER" | "NFK" | "NGA" | "NIC" | "NIU" | "NLD" | "NOR" | "NPL" | "NRU" | "NZL" | "OMN" | "PAK" | "PAN" | "PER" | "PHL" | "PLW" | "PNG" | "POL" | "PRI" | "PRT" | "PRY" | "PSE" | "PYF" | "QAT" | "REU" | "ROU" | "RUS" | "RWA" | "SAU" | "SEN" | "SGP" | "SHN" | "SLB" | "SLE" | "SLV" | "SMR" | "SOM" | "SPM" | "SRB" | "SSD" | "STP" | "SUR" | "SVK" | "SVN" | "SWE" | "SWZ" | "SXM" | "SYC" | "TCA" | "TCD" | "TGO" | "THA" | "TJK" | "TKM" | "TLS" | "TON" | "TTO" | "TUN" | "TUR" | "TUV" | "TWN" | "TZA" | "UGA" | "UKR" | "UMI" | "URY" | "USA" | "UZB" | "VAT" | "VCT" | "VEN" | "VGB" | "VIR" | "VNM" | "VUT" | "WLF" | "WSM" | "XKS" | "YEM" | "ZAF" | "ZMB" | "ZWE")>; "filter[rating]"?: Array<string>; "filter[reviewTerritory]"?: Array<string>; "exists[publishedResponse]"?: boolean; "sort"?: Array<("rating" | "-rating" | "createdDate" | "-createdDate")>; "fields[customerReviews]"?: Array<("rating" | "title" | "body" | "reviewerNickname" | "createdDate" | "territory" | "response" | "reviewTerritory")>; "fields[customerReviewResponses]"?: Array<("responseBody" | "lastModifiedDate" | "state" | "review")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("response" | "reviewTerritory")>; }; };
    output: Schemas["CustomerReviewsResponse"];
  };
  "apps_endUserLicenseAgreement_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppEndUserLicenseAgreementLinkageResponse"];
  };
  "apps_endUserLicenseAgreement_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[endUserLicenseAgreements]"?: Array<("agreementText" | "app" | "territories")>; }; };
    output: Schemas["EndUserLicenseAgreementWithoutIncludesResponse"];
  };
  "apps_gameCenterDetail_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppGameCenterDetailLinkageResponse"];
  };
  "apps_gameCenterDetail_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases" | "versions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterActivityVersionReleases]"?: Array<("version")>; "fields[gameCenterChallengeVersionReleases]"?: Array<("version")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "include"?: Array<("app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "challengesMinimumPlatformVersions")>; "limit[gameCenterAppVersions]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[gameCenterLeaderboardsV2]"?: number; "limit[gameCenterLeaderboardSets]"?: number; "limit[gameCenterLeaderboardSetsV2]"?: number; "limit[gameCenterAchievements]"?: number; "limit[gameCenterAchievementsV2]"?: number; "limit[gameCenterActivities]"?: number; "limit[gameCenterChallenges]"?: number; "limit[achievementReleases]"?: number; "limit[activityReleases]"?: number; "limit[challengeReleases]"?: number; "limit[leaderboardReleases]"?: number; "limit[leaderboardSetReleases]"?: number; "limit[challengesMinimumPlatformVersions]"?: number; }; };
    output: Schemas["GameCenterDetailResponse"];
  };
  "apps_gameCenterEnabledVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppGameCenterEnabledVersionsLinkagesResponse"];
  };
  "apps_gameCenterEnabledVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[versionString]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("versionString" | "-versionString")>; "fields[gameCenterEnabledVersions]"?: Array<("platform" | "versionString" | "iconAsset" | "compatibleVersions" | "app")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("compatibleVersions" | "app")>; "limit[compatibleVersions]"?: number; }; };
    output: Schemas["GameCenterEnabledVersionsResponse"];
  };
  "apps_inAppPurchases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppInAppPurchasesLinkagesResponse"];
  };
  "apps_inAppPurchases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[inAppPurchaseType]"?: Array<("AUTOMATICALLY_RENEWABLE_SUBSCRIPTION" | "NON_CONSUMABLE" | "CONSUMABLE" | "NON_RENEWING_SUBSCRIPTION" | "FREE_SUBSCRIPTION")>; "filter[canBeSubmitted]"?: Array<string>; "sort"?: Array<("referenceName" | "-referenceName" | "productId" | "-productId" | "inAppPurchaseType" | "-inAppPurchaseType")>; "fields[inAppPurchases]"?: Array<("referenceName" | "productId" | "inAppPurchaseType" | "state" | "apps")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("apps")>; "limit[apps]"?: number; }; };
    output: Schemas["InAppPurchasesResponse"];
  };
  "apps_inAppPurchasesV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppInAppPurchasesV2LinkagesResponse"];
  };
  "apps_inAppPurchasesV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[productId]"?: Array<string>; "filter[name]"?: Array<string>; "filter[state]"?: Array<("MISSING_METADATA" | "WAITING_FOR_UPLOAD" | "PROCESSING_CONTENT" | "READY_TO_SUBMIT" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "DEVELOPER_ACTION_NEEDED" | "PENDING_BINARY_APPROVAL" | "APPROVED" | "DEVELOPER_REMOVED_FROM_SALE" | "REMOVED_FROM_SALE" | "REJECTED")>; "filter[inAppPurchaseType]"?: Array<("CONSUMABLE" | "NON_CONSUMABLE" | "NON_RENEWING_SUBSCRIPTION")>; "sort"?: Array<("name" | "-name" | "inAppPurchaseType" | "-inAppPurchaseType")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[inAppPurchaseLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "inAppPurchaseV2")>; "fields[inAppPurchaseContents]"?: Array<("fileName" | "fileSize" | "url" | "lastModifiedDate" | "inAppPurchaseV2")>; "fields[inAppPurchaseAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "inAppPurchaseV2")>; "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[inAppPurchasePriceSchedules]"?: Array<("baseTerritory" | "manualPrices" | "automaticPrices")>; "fields[inAppPurchaseAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "inAppPurchase")>; "fields[inAppPurchaseOfferCodes]"?: Array<("name" | "customerEligibilities" | "productionCodeCount" | "sandboxCodeCount" | "active" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[inAppPurchaseVersions]"?: Array<("version" | "state" | "inAppPurchase" | "image" | "images" | "localizations")>; "limit"?: number; "include"?: Array<("inAppPurchaseLocalizations" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "limit[inAppPurchaseLocalizations]"?: number; "limit[images]"?: number; "limit[offerCodes]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["InAppPurchasesV2Response"];
  };
  "apps_marketplaceSearchDetail_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppMarketplaceSearchDetailLinkageResponse"];
  };
  "apps_marketplaceSearchDetail_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[marketplaceSearchDetails]"?: Array<("catalogUrl")>; }; };
    output: Schemas["MarketplaceSearchDetailResponse"];
  };
  "apps_perfPowerMetrics_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<("IOS")>; "filter[metricType]"?: Array<("DISK" | "HANG" | "BATTERY" | "LAUNCH" | "MEMORY" | "ANIMATION" | "TERMINATION" | "STORAGE")>; "filter[deviceType]"?: Array<string>; }; };
    output: Schemas["xcodeMetrics"];
  };
  "apps_performanceOverviews_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[deviceType]"?: Array<string>; }; };
    output: Schemas["xcodeOverview"];
  };
  "apps_preReleaseVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppPreReleaseVersionsLinkagesResponse"];
  };
  "apps_preReleaseVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "limit"?: number; }; };
    output: Schemas["PreReleaseVersionsWithoutIncludesResponse"];
  };
  "apps_promotedPurchases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppPromotedPurchasesLinkagesResponse"];
  };
  "apps_promotedPurchases_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["AppPromotedPurchasesLinkagesRequest"]; };
    output: void;
  };
  "apps_promotedPurchases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "limit"?: number; "include"?: Array<("inAppPurchaseV2" | "subscription")>; }; };
    output: Schemas["PromotedPurchasesResponse"];
  };
  "apps_retentionMessages_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppRetentionMessagesLinkagesResponse"];
  };
  "apps_retentionMessages_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "limit"?: number; "include"?: Array<("versions" | "subscriptions")>; "limit[versions]"?: number; "limit[subscriptions]"?: number; }; };
    output: Schemas["RetentionMessagesResponse"];
  };
  "apps_reviewSubmissions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppReviewSubmissionsLinkagesResponse"];
  };
  "apps_reviewSubmissions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[state]"?: Array<("READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "UNRESOLVED_ISSUES" | "CANCELING" | "COMPLETING" | "COMPLETE")>; "fields[reviewSubmissions]"?: Array<("platform" | "submittedDate" | "state" | "app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[reviewSubmissionItems]"?: Array<("state" | "appStoreVersion" | "appCustomProductPageVersion" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appEvent" | "appAssetLibraryImage" | "appAssetLibraryVideo" | "backgroundAssetVersion" | "gameCenterAchievementVersion" | "gameCenterActivityVersion" | "gameCenterChallengeVersion" | "gameCenterLeaderboardSetVersion" | "gameCenterLeaderboardVersion" | "inAppPurchaseVersion" | "subscriptionVersion" | "subscriptionGroupVersion" | "retentionMessageVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "limit"?: number; "include"?: Array<("app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "limit[items]"?: number; }; };
    output: Schemas["ReviewSubmissionsResponse"];
  };
  "apps_searchKeywords_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppSearchKeywordsLinkagesResponse"];
  };
  "apps_searchKeywords_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<string>; "filter[locale]"?: Array<string>; "fields[appKeywords]"?: Array<string>; "limit"?: number; }; };
    output: Schemas["AppKeywordsResponse"];
  };
  "apps_subscriptionGracePeriod_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["AppSubscriptionGracePeriodLinkageResponse"];
  };
  "apps_subscriptionGracePeriod_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionGracePeriods]"?: Array<("optIn" | "sandboxOptIn" | "duration" | "renewalType")>; }; };
    output: Schemas["SubscriptionGracePeriodResponse"];
  };
  "apps_subscriptionGroups_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppSubscriptionGroupsLinkagesResponse"];
  };
  "apps_subscriptionGroups_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[subscriptions.state]"?: Array<("MISSING_METADATA" | "READY_TO_SUBMIT" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "DEVELOPER_ACTION_NEEDED" | "PENDING_BINARY_APPROVAL" | "APPROVED" | "DEVELOPER_REMOVED_FROM_SALE" | "REMOVED_FROM_SALE" | "REJECTED")>; "sort"?: Array<("referenceName" | "-referenceName")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionGroupLocalizations]"?: Array<("name" | "customAppName" | "locale" | "state" | "subscriptionGroup")>; "fields[subscriptionGroupVersions]"?: Array<("version" | "state" | "subscriptionGroup" | "localizations")>; "limit"?: number; "include"?: Array<("subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "limit[subscriptions]"?: number; "limit[subscriptionGroupLocalizations]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["SubscriptionGroupsResponse"];
  };
  "apps_webhooks_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["AppWebhooksLinkagesResponse"];
  };
  "apps_webhooks_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[webhooks]"?: Array<("enabled" | "eventTypes" | "name" | "url" | "app" | "deliveries")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("app")>; }; };
    output: Schemas["WebhooksResponse"];
  };
  "backgroundAssetVersions_backgroundAssetUploadFiles_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BackgroundAssetVersionBackgroundAssetUploadFilesLinkagesResponse"];
  };
  "backgroundAssetVersions_backgroundAssetUploadFiles_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[backgroundAssetUploadFiles]"?: Array<("assetDeliveryState" | "assetToken" | "assetType" | "fileName" | "fileSize" | "sourceFileChecksum" | "sourceFileChecksums" | "uploadOperations")>; "limit"?: number; }; };
    output: Schemas["BackgroundAssetUploadFilesResponse"];
  };
  "backgroundAssets_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BackgroundAssetVersionsLinkagesResponse"];
  };
  "backgroundAssets_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[locale]"?: Array<string>; "filter[platforms]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[state]"?: Array<("AWAITING_UPLOAD" | "PROCESSING" | "FAILED" | "COMPLETE")>; "filter[version]"?: Array<string>; "filter[internalBetaRelease.state]"?: Array<("READY_FOR_TESTING" | "SUPERSEDED")>; "filter[externalBetaRelease.state]"?: Array<("READY_FOR_BETA_SUBMISSION" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "REJECTED" | "PROCESSING_FOR_TESTING" | "READY_FOR_TESTING" | "SUPERSEDED")>; "filter[appStoreRelease.state]"?: Array<("PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "REJECTED" | "PROCESSING_FOR_DISTRIBUTION" | "READY_FOR_DISTRIBUTION" | "SUPERSEDED")>; "sort"?: Array<("version" | "-version")>; "fields[backgroundAssetVersions]"?: Array<("createdDate" | "platforms" | "state" | "stateDetails" | "version" | "locale" | "backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile" | "backgroundAssetUploadFiles")>; "fields[backgroundAssets]"?: Array<("archived" | "assetPackIdentifier" | "createdDate" | "usedBytes" | "app" | "versions" | "appStoreVersion" | "internalBetaVersion" | "externalBetaVersion")>; "fields[backgroundAssetVersionInternalBetaReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetVersionExternalBetaReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetVersionAppStoreReleases]"?: Array<("state" | "backgroundAssetVersion")>; "fields[backgroundAssetUploadFiles]"?: Array<("assetDeliveryState" | "assetToken" | "assetType" | "fileName" | "fileSize" | "sourceFileChecksum" | "sourceFileChecksums" | "uploadOperations")>; "limit"?: number; "include"?: Array<("backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile")>; }; };
    output: Schemas["BackgroundAssetVersionsResponse"];
  };
  "betaAppLocalizations_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaAppLocalizationAppLinkageResponse"];
  };
  "betaAppLocalizations_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; }; };
    output: Schemas["AppWithoutIncludesResponse"];
  };
  "betaAppReviewDetails_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaAppReviewDetailAppLinkageResponse"];
  };
  "betaAppReviewDetails_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; }; };
    output: Schemas["AppWithoutIncludesResponse"];
  };
  "betaAppReviewSubmissions_build_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaAppReviewSubmissionBuildLinkageResponse"];
  };
  "betaAppReviewSubmissions_build_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; }; };
    output: Schemas["BuildWithoutIncludesResponse"];
  };
  "betaBuildLocalizations_build_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaBuildLocalizationBuildLinkageResponse"];
  };
  "betaBuildLocalizations_build_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; }; };
    output: Schemas["BuildWithoutIncludesResponse"];
  };
  "betaFeedbackCrashSubmissions_crashLog_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaFeedbackCrashSubmissionCrashLogLinkageResponse"];
  };
  "betaFeedbackCrashSubmissions_crashLog_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaCrashLogs]"?: Array<("logText")>; }; };
    output: Schemas["BetaCrashLogResponse"];
  };
  "betaGroups_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaGroupAppLinkageResponse"];
  };
  "betaGroups_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; }; };
    output: Schemas["AppWithoutIncludesResponse"];
  };
  "betaGroups_betaRecruitmentCriteria_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaGroupBetaRecruitmentCriteriaLinkageResponse"];
  };
  "betaGroups_betaRecruitmentCriteria_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaRecruitmentCriteria]"?: Array<("lastModifiedDate" | "deviceFamilyOsVersionFilters")>; }; };
    output: Schemas["BetaRecruitmentCriterionResponse"];
  };
  "betaGroups_betaRecruitmentCriterionCompatibleBuildCheck_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaGroupBetaRecruitmentCriterionCompatibleBuildCheckLinkageResponse"];
  };
  "betaGroups_betaRecruitmentCriterionCompatibleBuildCheck_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaRecruitmentCriterionCompatibleBuildChecks]"?: Array<("hasCompatibleBuild")>; }; };
    output: Schemas["BetaRecruitmentCriterionCompatibleBuildCheckResponse"];
  };
  "betaGroups_betaTesters_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BetaGroupBetaTestersLinkagesResponse"];
  };
  "betaGroups_betaTesters_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaGroupBetaTestersLinkagesRequest"]; };
    output: void;
  };
  "betaGroups_betaTesters_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaGroupBetaTestersLinkagesRequest"]; };
    output: void;
  };
  "betaGroups_betaTesters_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "limit"?: number; }; };
    output: Schemas["BetaTestersWithoutIncludesResponse"];
  };
  "betaGroups_builds_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BetaGroupBuildsLinkagesResponse"];
  };
  "betaGroups_builds_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaGroupBuildsLinkagesRequest"]; };
    output: void;
  };
  "betaGroups_builds_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaGroupBuildsLinkagesRequest"]; };
    output: void;
  };
  "betaGroups_builds_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "limit"?: number; }; };
    output: Schemas["BuildsWithoutIncludesResponse"];
  };
  "betaLicenseAgreements_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BetaLicenseAgreementAppLinkageResponse"];
  };
  "betaLicenseAgreements_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; }; };
    output: Schemas["AppWithoutIncludesResponse"];
  };
  "betaTesters_apps_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BetaTesterAppsLinkagesResponse"];
  };
  "betaTesters_apps_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaTesterAppsLinkagesRequest"]; };
    output: void;
  };
  "betaTesters_apps_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; }; };
    output: Schemas["AppsWithoutIncludesResponse"];
  };
  "betaTesters_betaGroups_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BetaTesterBetaGroupsLinkagesResponse"];
  };
  "betaTesters_betaGroups_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaTesterBetaGroupsLinkagesRequest"]; };
    output: void;
  };
  "betaTesters_betaGroups_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaTesterBetaGroupsLinkagesRequest"]; };
    output: void;
  };
  "betaTesters_betaGroups_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "limit"?: number; }; };
    output: Schemas["BetaGroupsWithoutIncludesResponse"];
  };
  "betaTesters_builds_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BetaTesterBuildsLinkagesResponse"];
  };
  "betaTesters_builds_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaTesterBuildsLinkagesRequest"]; };
    output: void;
  };
  "betaTesters_builds_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BetaTesterBuildsLinkagesRequest"]; };
    output: void;
  };
  "betaTesters_builds_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "limit"?: number; }; };
    output: Schemas["BuildsWithoutIncludesResponse"];
  };
  "buildBetaDetails_build_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildBetaDetailBuildLinkageResponse"];
  };
  "buildBetaDetails_build_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[betaBuildLocalizations]"?: Array<("whatsNew" | "locale" | "build")>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[betaAppReviewSubmissions]"?: Array<("betaReviewState" | "submittedDate" | "build")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[buildBetaDetails]"?: Array<("autoNotifyEnabled" | "internalBuildState" | "externalBuildState" | "build")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[buildIcons]"?: Array<("iconAsset" | "iconType" | "masked" | "name")>; "fields[buildBundles]"?: Array<("bundleId" | "bundleType" | "sdkBuild" | "platformBuild" | "fileName" | "hasSirikit" | "hasOnDemandResources" | "hasPrerenderedIcon" | "usesLocationServices" | "isIosBuildMacAppStoreCompatible" | "includesSymbols" | "dSYMUrl" | "supportedArchitectures" | "requiredCapabilities" | "deviceProtocols" | "locales" | "entitlements" | "baDownloadAllowance" | "baMaxInstallSize" | "minimumOsVersion" | "appClipDomainCacheStatus" | "appClipDomainDebugStatus" | "betaAppClipInvocations" | "buildBundleFileSizes")>; "fields[buildUploads]"?: Array<("cfBundleShortVersionString" | "cfBundleVersion" | "createdDate" | "state" | "platform" | "uploadedDate" | "build" | "assetFile" | "assetDescriptionFile" | "assetSpiFile" | "buildUploadFiles")>; "include"?: Array<("preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload")>; "limit[individualTesters]"?: number; "limit[betaGroups]"?: number; "limit[betaBuildLocalizations]"?: number; "limit[icons]"?: number; "limit[buildBundles]"?: number; }; };
    output: Schemas["BuildResponse"];
  };
  "buildBundles_appClipDomainCacheStatus_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildBundleAppClipDomainCacheStatusLinkageResponse"];
  };
  "buildBundles_appClipDomainCacheStatus_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appClipDomainStatuses]"?: Array<("domains" | "lastUpdatedDate")>; }; };
    output: Schemas["AppClipDomainStatusResponse"];
  };
  "buildBundles_appClipDomainDebugStatus_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildBundleAppClipDomainDebugStatusLinkageResponse"];
  };
  "buildBundles_appClipDomainDebugStatus_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appClipDomainStatuses]"?: Array<("domains" | "lastUpdatedDate")>; }; };
    output: Schemas["AppClipDomainStatusResponse"];
  };
  "buildBundles_betaAppClipInvocations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BuildBundleBetaAppClipInvocationsLinkagesResponse"];
  };
  "buildBundles_betaAppClipInvocations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaAppClipInvocations]"?: Array<("url" | "betaAppClipInvocationLocalizations")>; "fields[betaAppClipInvocationLocalizations]"?: Array<("title" | "locale")>; "limit"?: number; "include"?: Array<("betaAppClipInvocationLocalizations")>; "limit[betaAppClipInvocationLocalizations]"?: number; }; };
    output: Schemas["BetaAppClipInvocationsResponse"];
  };
  "buildBundles_buildBundleFileSizes_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BuildBundleBuildBundleFileSizesLinkagesResponse"];
  };
  "buildBundles_buildBundleFileSizes_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[buildBundleFileSizes]"?: Array<("deviceModel" | "osVersion" | "downloadBytes" | "installBytes")>; "limit"?: number; }; };
    output: Schemas["BuildBundleFileSizesResponse"];
  };
  "buildUploads_buildUploadFiles_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BuildUploadBuildUploadFilesLinkagesResponse"];
  };
  "buildUploads_buildUploadFiles_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[buildUploadFiles]"?: Array<("assetDeliveryState" | "assetToken" | "assetType" | "fileName" | "fileSize" | "sourceFileChecksums" | "uploadOperations" | "uti")>; "limit"?: number; }; };
    output: Schemas["BuildUploadFilesResponse"];
  };
  "builds_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildAppLinkageResponse"];
  };
  "builds_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; }; };
    output: Schemas["AppWithoutIncludesResponse"];
  };
  "builds_appEncryptionDeclaration_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildAppEncryptionDeclarationLinkageResponse"];
  };
  "builds_appEncryptionDeclaration_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["BuildAppEncryptionDeclarationLinkageRequest"]; };
    output: void;
  };
  "builds_appEncryptionDeclaration_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; }; };
    output: Schemas["AppEncryptionDeclarationWithoutIncludesResponse"];
  };
  "builds_appStoreVersion_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildAppStoreVersionLinkageResponse"];
  };
  "builds_appStoreVersion_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[appStoreVersionPhasedReleases]"?: Array<("phasedReleaseState" | "startDate" | "totalPauseDuration" | "currentDayNumber")>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[routingAppCoverages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreVersion")>; "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "fields[appStoreVersionSubmissions]"?: Array<("appStoreVersion")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "include"?: Array<("app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "alternativeDistributionPackage")>; "limit[appStoreVersionLocalizations]"?: number; "limit[appStoreVersionExperiments]"?: number; "limit[appStoreVersionExperimentsV2]"?: number; }; };
    output: Schemas["AppStoreVersionResponse"];
  };
  "builds_betaAppReviewSubmission_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildBetaAppReviewSubmissionLinkageResponse"];
  };
  "builds_betaAppReviewSubmission_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaAppReviewSubmissions]"?: Array<("betaReviewState" | "submittedDate" | "build")>; }; };
    output: Schemas["BetaAppReviewSubmissionWithoutIncludesResponse"];
  };
  "builds_betaBuildLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BuildBetaBuildLocalizationsLinkagesResponse"];
  };
  "builds_betaBuildLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaBuildLocalizations]"?: Array<("whatsNew" | "locale" | "build")>; "limit"?: number; }; };
    output: Schemas["BetaBuildLocalizationsWithoutIncludesResponse"];
  };
  "builds_betaGroups_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BuildBetaGroupsLinkagesRequest"]; };
    output: void;
  };
  "builds_betaGroups_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BuildBetaGroupsLinkagesRequest"]; };
    output: void;
  };
  "builds_buildBetaDetail_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildBuildBetaDetailLinkageResponse"];
  };
  "builds_buildBetaDetail_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[buildBetaDetails]"?: Array<("autoNotifyEnabled" | "internalBuildState" | "externalBuildState" | "build")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "include"?: Array<("build")>; }; };
    output: Schemas["BuildBetaDetailResponse"];
  };
  "builds_diagnosticSignatures_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BuildDiagnosticSignaturesLinkagesResponse"];
  };
  "builds_diagnosticSignatures_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[diagnosticType]"?: Array<("DISK_WRITES" | "HANGS" | "LAUNCHES")>; "fields[diagnosticSignatures]"?: Array<("diagnosticType" | "signature" | "weight" | "insight" | "logs")>; "limit"?: number; }; };
    output: Schemas["DiagnosticSignaturesResponse"];
  };
  "builds_icons_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BuildIconsLinkagesResponse"];
  };
  "builds_icons_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[buildIcons]"?: Array<("iconAsset" | "iconType" | "masked" | "name")>; "limit"?: number; }; };
    output: Schemas["BuildIconsWithoutIncludesResponse"];
  };
  "builds_individualTesters_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BuildIndividualTestersLinkagesResponse"];
  };
  "builds_individualTesters_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BuildIndividualTestersLinkagesRequest"]; };
    output: void;
  };
  "builds_individualTesters_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["BuildIndividualTestersLinkagesRequest"]; };
    output: void;
  };
  "builds_individualTesters_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "limit"?: number; }; };
    output: Schemas["BetaTestersWithoutIncludesResponse"];
  };
  "builds_perfPowerMetrics_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<("IOS")>; "filter[metricType]"?: Array<("DISK" | "HANG" | "BATTERY" | "LAUNCH" | "MEMORY" | "ANIMATION" | "TERMINATION" | "STORAGE")>; "filter[deviceType]"?: Array<string>; }; };
    output: Schemas["xcodeMetrics"];
  };
  "builds_preReleaseVersion_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BuildPreReleaseVersionLinkageResponse"];
  };
  "builds_preReleaseVersion_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; }; };
    output: Schemas["PrereleaseVersionWithoutIncludesResponse"];
  };
  "bundleIds_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["BundleIdAppLinkageResponse"];
  };
  "bundleIds_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; }; };
    output: Schemas["AppWithoutIncludesResponse"];
  };
  "bundleIds_bundleIdCapabilities_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BundleIdBundleIdCapabilitiesLinkagesResponse"];
  };
  "bundleIds_bundleIdCapabilities_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[bundleIdCapabilities]"?: Array<("capabilityType" | "settings")>; "limit"?: number; }; };
    output: Schemas["BundleIdCapabilitiesWithoutIncludesResponse"];
  };
  "bundleIds_profiles_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BundleIdProfilesLinkagesResponse"];
  };
  "bundleIds_profiles_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[profiles]"?: Array<("name" | "platform" | "profileType" | "profileState" | "profileContent" | "uuid" | "createdDate" | "expirationDate" | "bundleId" | "devices" | "certificates")>; "limit"?: number; }; };
    output: Schemas["ProfilesWithoutIncludesResponse"];
  };
  "certificates_passTypeId_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["CertificatePassTypeIdLinkageResponse"];
  };
  "certificates_passTypeId_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[passTypeIds]"?: Array<("name" | "identifier" | "certificates")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "include"?: Array<("certificates")>; "limit[certificates]"?: number; }; };
    output: Schemas["PassTypeIdResponse"];
  };
  "ciBuildActions_artifacts_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiBuildActionArtifactsLinkagesResponse"];
  };
  "ciBuildActions_artifacts_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciArtifacts]"?: Array<("fileType" | "fileName" | "fileSize" | "downloadUrl")>; "limit"?: number; }; };
    output: Schemas["CiArtifactsResponse"];
  };
  "ciBuildActions_buildRun_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["CiBuildActionBuildRunLinkageResponse"];
  };
  "ciBuildActions_buildRun_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciBuildRuns]"?: Array<("number" | "createdDate" | "startedDate" | "finishedDate" | "sourceCommit" | "destinationCommit" | "isPullRequestBuild" | "issueCounts" | "executionProgress" | "completionStatus" | "startReason" | "cancelReason" | "builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "actions" | "pullRequest")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[ciWorkflows]"?: Array<("name" | "description" | "branchStartCondition" | "tagStartCondition" | "pullRequestStartCondition" | "scheduledStartCondition" | "manualBranchStartCondition" | "manualTagStartCondition" | "manualPullRequestStartCondition" | "actions" | "isEnabled" | "isLockedForEditing" | "clean" | "containerFilePath" | "lastModifiedDate" | "product" | "repository" | "xcodeVersion" | "macOsVersion" | "buildRuns")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "fields[scmPullRequests]"?: Array<("title" | "number" | "webUrl" | "sourceRepositoryOwner" | "sourceRepositoryName" | "sourceBranchName" | "destinationRepositoryOwner" | "destinationRepositoryName" | "destinationBranchName" | "isClosed" | "isCrossRepository" | "repository")>; "include"?: Array<("builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "pullRequest")>; "limit[builds]"?: number; }; };
    output: Schemas["CiBuildRunResponse"];
  };
  "ciBuildActions_issues_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiBuildActionIssuesLinkagesResponse"];
  };
  "ciBuildActions_issues_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciIssues]"?: Array<("issueType" | "message" | "fileSource" | "category")>; "limit"?: number; }; };
    output: Schemas["CiIssuesResponse"];
  };
  "ciBuildActions_testResults_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiBuildActionTestResultsLinkagesResponse"];
  };
  "ciBuildActions_testResults_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciTestResults]"?: Array<("className" | "name" | "status" | "fileSource" | "message" | "destinationTestResults")>; "limit"?: number; }; };
    output: Schemas["CiTestResultsResponse"];
  };
  "ciBuildRuns_actions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiBuildRunActionsLinkagesResponse"];
  };
  "ciBuildRuns_actions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciBuildActions]"?: Array<("name" | "actionType" | "startedDate" | "finishedDate" | "issueCounts" | "executionProgress" | "completionStatus" | "isRequiredToPass" | "buildRun" | "artifacts" | "issues" | "testResults")>; "fields[ciBuildRuns]"?: Array<("number" | "createdDate" | "startedDate" | "finishedDate" | "sourceCommit" | "destinationCommit" | "isPullRequestBuild" | "issueCounts" | "executionProgress" | "completionStatus" | "startReason" | "cancelReason" | "builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "actions" | "pullRequest")>; "limit"?: number; "include"?: Array<("buildRun")>; }; };
    output: Schemas["CiBuildActionsResponse"];
  };
  "ciBuildRuns_builds_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiBuildRunBuildsLinkagesResponse"];
  };
  "ciBuildRuns_builds_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[version]"?: Array<string>; "filter[expired]"?: Array<string>; "filter[processingState]"?: Array<("PROCESSING" | "FAILED" | "INVALID" | "VALID")>; "filter[betaAppReviewSubmission.betaReviewState]"?: Array<("WAITING_FOR_REVIEW" | "IN_REVIEW" | "REJECTED" | "APPROVED")>; "filter[usesNonExemptEncryption]"?: Array<string>; "filter[preReleaseVersion.version]"?: Array<string>; "filter[preReleaseVersion.platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[buildAudienceType]"?: Array<("INTERNAL_ONLY" | "APP_STORE_ELIGIBLE")>; "filter[preReleaseVersion]"?: Array<string>; "filter[app]"?: Array<string>; "filter[betaGroups]"?: Array<string>; "filter[appStoreVersion]"?: Array<string>; "filter[id]"?: Array<string>; "exists[usesNonExemptEncryption]"?: boolean; "sort"?: Array<("version" | "-version" | "uploadedDate" | "-uploadedDate" | "preReleaseVersion" | "-preReleaseVersion")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[betaTesters]"?: Array<("firstName" | "lastName" | "email" | "inviteType" | "state" | "appDevices" | "apps" | "betaGroups" | "builds")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[betaBuildLocalizations]"?: Array<("whatsNew" | "locale" | "build")>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[betaAppReviewSubmissions]"?: Array<("betaReviewState" | "submittedDate" | "build")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[buildBetaDetails]"?: Array<("autoNotifyEnabled" | "internalBuildState" | "externalBuildState" | "build")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[buildIcons]"?: Array<("iconAsset" | "iconType" | "masked" | "name")>; "fields[buildBundles]"?: Array<("bundleId" | "bundleType" | "sdkBuild" | "platformBuild" | "fileName" | "hasSirikit" | "hasOnDemandResources" | "hasPrerenderedIcon" | "usesLocationServices" | "isIosBuildMacAppStoreCompatible" | "includesSymbols" | "dSYMUrl" | "supportedArchitectures" | "requiredCapabilities" | "deviceProtocols" | "locales" | "entitlements" | "baDownloadAllowance" | "baMaxInstallSize" | "minimumOsVersion" | "appClipDomainCacheStatus" | "appClipDomainDebugStatus" | "betaAppClipInvocations" | "buildBundleFileSizes")>; "fields[buildUploads]"?: Array<("cfBundleShortVersionString" | "cfBundleVersion" | "createdDate" | "state" | "platform" | "uploadedDate" | "build" | "assetFile" | "assetDescriptionFile" | "assetSpiFile" | "buildUploadFiles")>; "limit"?: number; "include"?: Array<("preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload")>; "limit[individualTesters]"?: number; "limit[betaGroups]"?: number; "limit[betaBuildLocalizations]"?: number; "limit[icons]"?: number; "limit[buildBundles]"?: number; }; };
    output: Schemas["BuildsResponse"];
  };
  "ciMacOsVersions_xcodeVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiMacOsVersionXcodeVersionsLinkagesResponse"];
  };
  "ciMacOsVersions_xcodeVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciXcodeVersions]"?: Array<("version" | "name" | "testDestinations" | "macOsVersions")>; "fields[ciMacOsVersions]"?: Array<("version" | "name" | "xcodeVersions")>; "limit"?: number; "include"?: Array<("macOsVersions")>; "limit[macOsVersions]"?: number; }; };
    output: Schemas["CiXcodeVersionsResponse"];
  };
  "ciProducts_additionalRepositories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiProductAdditionalRepositoriesLinkagesResponse"];
  };
  "ciProducts_additionalRepositories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[id]"?: Array<string>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "fields[scmProviders]"?: Array<("scmProviderType" | "url" | "repositories")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "limit"?: number; "include"?: Array<("scmProvider" | "defaultBranch")>; }; };
    output: Schemas["ScmRepositoriesResponse"];
  };
  "ciProducts_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["CiProductAppLinkageResponse"];
  };
  "ciProducts_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appEncryptionDeclarations]"?: Array<("appDescription" | "createdDate" | "usesEncryption" | "exempt" | "containsProprietaryCryptography" | "containsThirdPartyCryptography" | "availableOnFrenchStore" | "platform" | "uploadedDate" | "documentUrl" | "documentName" | "documentType" | "appEncryptionDeclarationState" | "codeValue" | "app" | "builds" | "appEncryptionDeclarationDocument")>; "fields[buildIcons]"?: Array<("iconAsset" | "iconType" | "masked" | "name")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[betaGroups]"?: Array<("name" | "createdDate" | "isInternalGroup" | "hasAccessToAllBuilds" | "publicLinkEnabled" | "publicLinkId" | "publicLinkLimitEnabled" | "publicLinkLimit" | "publicLink" | "feedbackEnabled" | "iosBuildsAvailableForAppleSiliconMac" | "iosBuildsAvailableForAppleVision" | "app" | "builds" | "betaTesters" | "betaRecruitmentCriteria" | "betaRecruitmentCriterionCompatibleBuildCheck")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[preReleaseVersions]"?: Array<("version" | "platform" | "builds" | "app")>; "fields[betaAppLocalizations]"?: Array<("feedbackEmail" | "marketingUrl" | "privacyPolicyUrl" | "tvOsPrivacyPolicy" | "description" | "locale" | "app")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[betaLicenseAgreements]"?: Array<("agreementText" | "app")>; "fields[betaAppReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "app")>; "fields[appInfos]"?: Array<("appStoreState" | "state" | "appStoreAgeRating" | "australiaAgeRating" | "brazilAgeRating" | "brazilAgeRatingV2" | "franceAgeRating" | "koreaAgeRating" | "app" | "ageRatingDeclaration" | "appInfoLocalizations" | "primaryCategory" | "primarySubcategoryOne" | "primarySubcategoryTwo" | "secondaryCategory" | "secondarySubcategoryOne" | "secondarySubcategoryTwo" | "territoryAgeRatings")>; "fields[appClips]"?: Array<("bundleId" | "app" | "appClipDefaultExperiences" | "appClipAdvancedExperiences")>; "fields[endUserLicenseAgreements]"?: Array<("agreementText" | "app" | "territories")>; "fields[inAppPurchases]"?: Array<("referenceName" | "productId" | "inAppPurchaseType" | "state" | "apps" | "name" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "fields[gameCenterEnabledVersions]"?: Array<("platform" | "versionString" | "iconAsset" | "compatibleVersions" | "app")>; "fields[appCustomProductPages]"?: Array<("name" | "url" | "visible" | "app" | "appCustomProductPageVersions")>; "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[reviewSubmissions]"?: Array<("platform" | "submittedDate" | "state" | "app" | "items" | "appStoreVersionForReview" | "submittedByActor" | "lastUpdatedByActor")>; "fields[subscriptionGracePeriods]"?: Array<("optIn" | "sandboxOptIn" | "duration" | "renewalType")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "platform" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "app" | "latestControlVersion" | "controlVersions" | "appStoreVersionExperimentTreatments")>; "fields[androidToIosAppMappingDetails]"?: Array<("packageName" | "appSigningKeyPublicCertificateSha256Fingerprints")>; "include"?: Array<("appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaGroups" | "appStoreVersions" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "endUserLicenseAgreement" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "androidToIosAppMappingDetails")>; "limit[appEncryptionDeclarations]"?: number; "limit[betaGroups]"?: number; "limit[appStoreVersions]"?: number; "limit[preReleaseVersions]"?: number; "limit[betaAppLocalizations]"?: number; "limit[builds]"?: number; "limit[appInfos]"?: number; "limit[appClips]"?: number; "limit[inAppPurchases]"?: number; "limit[subscriptionGroups]"?: number; "limit[retentionMessages]"?: number; "limit[gameCenterEnabledVersions]"?: number; "limit[appCustomProductPages]"?: number; "limit[inAppPurchasesV2]"?: number; "limit[promotedPurchases]"?: number; "limit[appEvents]"?: number; "limit[reviewSubmissions]"?: number; "limit[appStoreVersionExperimentsV2]"?: number; "limit[androidToIosAppMappingDetails]"?: number; }; };
    output: Schemas["AppResponse"];
  };
  "ciProducts_buildRuns_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiProductBuildRunsLinkagesResponse"];
  };
  "ciProducts_buildRuns_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[builds]"?: Array<string>; "sort"?: Array<("number" | "-number")>; "fields[ciBuildRuns]"?: Array<("number" | "createdDate" | "startedDate" | "finishedDate" | "sourceCommit" | "destinationCommit" | "isPullRequestBuild" | "issueCounts" | "executionProgress" | "completionStatus" | "startReason" | "cancelReason" | "builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "actions" | "pullRequest")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[ciWorkflows]"?: Array<("name" | "description" | "branchStartCondition" | "tagStartCondition" | "pullRequestStartCondition" | "scheduledStartCondition" | "manualBranchStartCondition" | "manualTagStartCondition" | "manualPullRequestStartCondition" | "actions" | "isEnabled" | "isLockedForEditing" | "clean" | "containerFilePath" | "lastModifiedDate" | "product" | "repository" | "xcodeVersion" | "macOsVersion" | "buildRuns")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "fields[scmPullRequests]"?: Array<("title" | "number" | "webUrl" | "sourceRepositoryOwner" | "sourceRepositoryName" | "sourceBranchName" | "destinationRepositoryOwner" | "destinationRepositoryName" | "destinationBranchName" | "isClosed" | "isCrossRepository" | "repository")>; "limit"?: number; "include"?: Array<("builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "pullRequest")>; "limit[builds]"?: number; }; };
    output: Schemas["CiBuildRunsResponse"];
  };
  "ciProducts_primaryRepositories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiProductPrimaryRepositoriesLinkagesResponse"];
  };
  "ciProducts_primaryRepositories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[id]"?: Array<string>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "fields[scmProviders]"?: Array<("scmProviderType" | "url" | "repositories")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "limit"?: number; "include"?: Array<("scmProvider" | "defaultBranch")>; }; };
    output: Schemas["ScmRepositoriesResponse"];
  };
  "ciProducts_workflows_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiProductWorkflowsLinkagesResponse"];
  };
  "ciProducts_workflows_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciWorkflows]"?: Array<("name" | "description" | "branchStartCondition" | "tagStartCondition" | "pullRequestStartCondition" | "scheduledStartCondition" | "manualBranchStartCondition" | "manualTagStartCondition" | "manualPullRequestStartCondition" | "actions" | "isEnabled" | "isLockedForEditing" | "clean" | "containerFilePath" | "lastModifiedDate" | "product" | "repository" | "xcodeVersion" | "macOsVersion" | "buildRuns")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "fields[ciXcodeVersions]"?: Array<("version" | "name" | "testDestinations" | "macOsVersions")>; "fields[ciMacOsVersions]"?: Array<("version" | "name" | "xcodeVersions")>; "limit"?: number; "include"?: Array<("product" | "repository" | "xcodeVersion" | "macOsVersion")>; }; };
    output: Schemas["CiWorkflowsResponse"];
  };
  "ciWorkflows_buildRuns_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiWorkflowBuildRunsLinkagesResponse"];
  };
  "ciWorkflows_buildRuns_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[builds]"?: Array<string>; "sort"?: Array<("number" | "-number")>; "fields[ciBuildRuns]"?: Array<("number" | "createdDate" | "startedDate" | "finishedDate" | "sourceCommit" | "destinationCommit" | "isPullRequestBuild" | "issueCounts" | "executionProgress" | "completionStatus" | "startReason" | "cancelReason" | "builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "actions" | "pullRequest")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[ciWorkflows]"?: Array<("name" | "description" | "branchStartCondition" | "tagStartCondition" | "pullRequestStartCondition" | "scheduledStartCondition" | "manualBranchStartCondition" | "manualTagStartCondition" | "manualPullRequestStartCondition" | "actions" | "isEnabled" | "isLockedForEditing" | "clean" | "containerFilePath" | "lastModifiedDate" | "product" | "repository" | "xcodeVersion" | "macOsVersion" | "buildRuns")>; "fields[ciProducts]"?: Array<("name" | "createdDate" | "productType" | "app" | "bundleId" | "workflows" | "primaryRepositories" | "additionalRepositories" | "buildRuns")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "fields[scmPullRequests]"?: Array<("title" | "number" | "webUrl" | "sourceRepositoryOwner" | "sourceRepositoryName" | "sourceBranchName" | "destinationRepositoryOwner" | "destinationRepositoryName" | "destinationBranchName" | "isClosed" | "isCrossRepository" | "repository")>; "limit"?: number; "include"?: Array<("builds" | "workflow" | "product" | "sourceBranchOrTag" | "destinationBranch" | "pullRequest")>; "limit[builds]"?: number; }; };
    output: Schemas["CiBuildRunsResponse"];
  };
  "ciWorkflows_repository_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["CiWorkflowRepositoryLinkageResponse"];
  };
  "ciWorkflows_repository_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "fields[scmProviders]"?: Array<("scmProviderType" | "url" | "repositories")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "include"?: Array<("scmProvider" | "defaultBranch")>; }; };
    output: Schemas["ScmRepositoryResponse"];
  };
  "ciXcodeVersions_macOsVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["CiXcodeVersionMacOsVersionsLinkagesResponse"];
  };
  "ciXcodeVersions_macOsVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[ciMacOsVersions]"?: Array<("version" | "name" | "xcodeVersions")>; "fields[ciXcodeVersions]"?: Array<("version" | "name" | "testDestinations" | "macOsVersions")>; "limit"?: number; "include"?: Array<("xcodeVersions")>; "limit[xcodeVersions]"?: number; }; };
    output: Schemas["CiMacOsVersionsResponse"];
  };
  "customerReviews_response_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["CustomerReviewResponseLinkageResponse"];
  };
  "customerReviews_response_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[customerReviewResponses]"?: Array<("responseBody" | "lastModifiedDate" | "state" | "review")>; "fields[customerReviews]"?: Array<("rating" | "title" | "body" | "reviewerNickname" | "createdDate" | "territory" | "response" | "reviewTerritory")>; "include"?: Array<("review")>; }; };
    output: Schemas["CustomerReviewResponseV1Response"];
  };
  "diagnosticSignatures_logs_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["diagnosticLogs"];
  };
  "endUserLicenseAgreements_territories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["EndUserLicenseAgreementTerritoriesLinkagesResponse"];
  };
  "endUserLicenseAgreements_territories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[territories]"?: Array<("currency")>; "limit"?: number; }; };
    output: Schemas["TerritoriesWithoutIncludesResponse"];
  };
  "gameCenterAchievementLocalizationsV2_image_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterAchievementLocalizationV2ImageLinkageResponse"];
  };
  "gameCenterAchievementLocalizationsV2_image_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "version" | "image")>; "include"?: Array<("localization")>; }; };
    output: Schemas["GameCenterAchievementImageV2Response"];
  };
  "gameCenterAchievementLocalizations_gameCenterAchievement_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterAchievementLocalizationGameCenterAchievementLinkageResponse"];
  };
  "gameCenterAchievementLocalizations_gameCenterAchievement_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterAchievementResponse"];
  };
  "gameCenterAchievementLocalizations_gameCenterAchievementImage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterAchievementLocalizationGameCenterAchievementImageLinkageResponse"];
  };
  "gameCenterAchievementLocalizations_gameCenterAchievementImage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterAchievementLocalization")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "include"?: Array<("gameCenterAchievementLocalization")>; }; };
    output: Schemas["GameCenterAchievementImageResponse"];
  };
  "gameCenterAchievementVersionsV2_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterAchievementVersionV2LocalizationsLinkagesResponse"];
  };
  "gameCenterAchievementVersionsV2_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "version" | "image")>; "fields[gameCenterAchievementVersions]"?: Array<("version" | "state" | "achievement" | "localizations")>; "fields[gameCenterAchievementImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "limit"?: number; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterAchievementLocalizationsV2Response"];
  };
  "gameCenterAchievementsV2_activity_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementV2ActivityLinkageRequest"]; };
    output: void;
  };
  "gameCenterAchievementsV2_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterAchievementV2VersionsLinkagesResponse"];
  };
  "gameCenterAchievementsV2_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementVersions]"?: Array<("version" | "state" | "achievement" | "localizations")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "activity" | "versions")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "version" | "image")>; "limit"?: number; "include"?: Array<("achievement" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["GameCenterAchievementVersionsV2Response"];
  };
  "gameCenterAchievements_activity_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementActivityLinkageRequest"]; };
    output: void;
  };
  "gameCenterAchievements_groupAchievement_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterAchievementGroupAchievementLinkageResponse"];
  };
  "gameCenterAchievements_groupAchievement_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAchievementGroupAchievementLinkageRequest"]; };
    output: void;
  };
  "gameCenterAchievements_groupAchievement_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterAchievementResponse"];
  };
  "gameCenterAchievements_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterAchievementLocalizationsLinkagesResponse"];
  };
  "gameCenterAchievements_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "fields[gameCenterAchievementImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterAchievementLocalization")>; "limit"?: number; "include"?: Array<("gameCenterAchievement" | "gameCenterAchievementImage")>; }; };
    output: Schemas["GameCenterAchievementLocalizationsResponse"];
  };
  "gameCenterAchievements_releases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterAchievementReleasesLinkagesResponse"];
  };
  "gameCenterAchievements_releases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[live]"?: Array<string>; "filter[gameCenterDetail]"?: Array<string>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterAchievement")>; }; };
    output: Schemas["GameCenterAchievementReleasesResponse"];
  };
  "gameCenterActivities_achievements_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityAchievementsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterActivities_achievements_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityAchievementsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterActivities_achievementsV2_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityAchievementsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterActivities_achievementsV2_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityAchievementsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterActivities_leaderboards_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterActivities_leaderboards_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterActivities_leaderboardsV2_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityLeaderboardsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterActivities_leaderboardsV2_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterActivityLeaderboardsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterActivities_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterActivityVersionsLinkagesResponse"];
  };
  "gameCenterActivities_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterActivityLocalizations]"?: Array<("locale" | "name" | "description" | "version" | "image")>; "fields[gameCenterActivityImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "fields[gameCenterActivityVersionReleases]"?: Array<("version")>; "limit"?: number; "include"?: Array<("activity" | "localizations" | "defaultImage" | "releases")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterActivityVersionsResponse"];
  };
  "gameCenterActivityLocalizations_image_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterActivityLocalizationImageLinkageResponse"];
  };
  "gameCenterActivityLocalizations_image_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["GameCenterActivityImageResponse"];
  };
  "gameCenterActivityVersions_defaultImage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterActivityVersionDefaultImageLinkageResponse"];
  };
  "gameCenterActivityVersions_defaultImage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["GameCenterActivityImageResponse"];
  };
  "gameCenterActivityVersions_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterActivityVersionLocalizationsLinkagesResponse"];
  };
  "gameCenterActivityVersions_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityLocalizations]"?: Array<("locale" | "name" | "description" | "version" | "image")>; "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "fields[gameCenterActivityImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "limit"?: number; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterActivityLocalizationsResponse"];
  };
  "gameCenterAppVersions_appStoreVersion_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterAppVersionAppStoreVersionLinkageResponse"];
  };
  "gameCenterAppVersions_appStoreVersion_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "fields[appStoreVersionPhasedReleases]"?: Array<("phasedReleaseState" | "startDate" | "totalPauseDuration" | "currentDayNumber")>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[routingAppCoverages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "uploadOperations" | "assetDeliveryState" | "appStoreVersion")>; "fields[appStoreReviewDetails]"?: Array<("contactFirstName" | "contactLastName" | "contactPhone" | "contactEmail" | "demoAccountName" | "demoAccountPassword" | "demoAccountRequired" | "notes" | "appStoreVersion" | "appStoreReviewAttachments")>; "fields[appStoreVersionSubmissions]"?: Array<("appStoreVersion")>; "fields[appClipDefaultExperiences]"?: Array<("action" | "appClip" | "releaseWithAppStoreVersion" | "appClipDefaultExperienceLocalizations" | "appClipAppStoreReviewDetail")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[alternativeDistributionPackages]"?: Array<("sourceFileChecksum" | "versions")>; "include"?: Array<("app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "alternativeDistributionPackage")>; "limit[appStoreVersionLocalizations]"?: number; "limit[appStoreVersionExperiments]"?: number; "limit[appStoreVersionExperimentsV2]"?: number; }; };
    output: Schemas["AppStoreVersionResponse"];
  };
  "gameCenterAppVersions_compatibilityVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterAppVersionCompatibilityVersionsLinkagesResponse"];
  };
  "gameCenterAppVersions_compatibilityVersions_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAppVersionCompatibilityVersionsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterAppVersions_compatibilityVersions_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterAppVersionCompatibilityVersionsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterAppVersions_compatibilityVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[enabled]"?: Array<string>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "limit"?: number; "include"?: Array<("compatibilityVersions" | "appStoreVersion")>; "limit[compatibilityVersions]"?: number; }; };
    output: Schemas["GameCenterAppVersionsResponse"];
  };
  "gameCenterChallengeLocalizations_image_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterChallengeLocalizationImageLinkageResponse"];
  };
  "gameCenterChallengeLocalizations_image_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["GameCenterChallengeImageResponse"];
  };
  "gameCenterChallengeVersions_defaultImage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterChallengeVersionDefaultImageLinkageResponse"];
  };
  "gameCenterChallengeVersions_defaultImage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["GameCenterChallengeImageResponse"];
  };
  "gameCenterChallengeVersions_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterChallengeVersionLocalizationsLinkagesResponse"];
  };
  "gameCenterChallengeVersions_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeLocalizations]"?: Array<("locale" | "name" | "description" | "version" | "image")>; "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "fields[gameCenterChallengeImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "limit"?: number; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterChallengeLocalizationsResponse"];
  };
  "gameCenterChallenges_leaderboard_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterChallengeLeaderboardLinkageRequest"]; };
    output: void;
  };
  "gameCenterChallenges_leaderboardV2_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterChallengeLeaderboardV2LinkageRequest"]; };
    output: void;
  };
  "gameCenterChallenges_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterChallengeVersionsLinkagesResponse"];
  };
  "gameCenterChallenges_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterChallengeLocalizations]"?: Array<("locale" | "name" | "description" | "version" | "image")>; "fields[gameCenterChallengeVersionReleases]"?: Array<("version")>; "fields[gameCenterChallengeImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "limit"?: number; "include"?: Array<("challenge" | "localizations" | "releases" | "defaultImage")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterChallengeVersionsResponse"];
  };
  "gameCenterDetails_achievementReleases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailAchievementReleasesLinkagesResponse"];
  };
  "gameCenterDetails_achievementReleases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[live]"?: Array<string>; "filter[gameCenterAchievement]"?: Array<string>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterAchievement")>; }; };
    output: Schemas["GameCenterAchievementReleasesResponse"];
  };
  "gameCenterDetails_activityReleases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailActivityReleasesLinkagesResponse"];
  };
  "gameCenterDetails_activityReleases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivityVersionReleases]"?: Array<("version")>; "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "limit"?: number; "include"?: Array<("version")>; }; };
    output: Schemas["GameCenterActivityVersionReleasesResponse"];
  };
  "gameCenterDetails_blockedPlayers_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailBlockedPlayersLinkagesResponse"];
  };
  "gameCenterDetails_blockedPlayers_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterDetailPlayers]"?: Array<("nickname" | "blocked" | "bundleId")>; "limit"?: number; }; };
    output: Schemas["GameCenterDetailPlayersResponse"];
  };
  "gameCenterDetails_challengeReleases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailChallengeReleasesLinkagesResponse"];
  };
  "gameCenterDetails_challengeReleases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterChallengeVersionReleases]"?: Array<("version")>; "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "limit"?: number; "include"?: Array<("version")>; }; };
    output: Schemas["GameCenterChallengeVersionReleasesResponse"];
  };
  "gameCenterDetails_challengesMinimumPlatformVersions_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailChallengesMinimumPlatformVersionsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterDetails_gameCenterAchievements_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterAchievementsLinkagesResponse"];
  };
  "gameCenterDetails_gameCenterAchievements_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailGameCenterAchievementsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterDetails_gameCenterAchievements_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterAchievementsResponse"];
  };
  "gameCenterDetails_gameCenterAchievementsV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterAchievementsV2LinkagesResponse"];
  };
  "gameCenterDetails_gameCenterAchievementsV2_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailGameCenterAchievementsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterDetails_gameCenterAchievementsV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "activity" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterAchievementVersions]"?: Array<("version" | "state" | "achievement" | "localizations")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "activity" | "versions")>; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterAchievementsV2Response"];
  };
  "gameCenterDetails_gameCenterActivities_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterActivitiesLinkagesResponse"];
  };
  "gameCenterDetails_gameCenterActivities_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "limit[achievements]"?: number; "limit[achievementsV2]"?: number; "limit[leaderboards]"?: number; "limit[leaderboardsV2]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterActivitiesResponse"];
  };
  "gameCenterDetails_gameCenterAppVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterAppVersionsLinkagesResponse"];
  };
  "gameCenterDetails_gameCenterAppVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[enabled]"?: Array<string>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "limit"?: number; "include"?: Array<("compatibilityVersions" | "appStoreVersion")>; "limit[compatibilityVersions]"?: number; }; };
    output: Schemas["GameCenterAppVersionsResponse"];
  };
  "gameCenterDetails_gameCenterChallenges_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterChallengesLinkagesResponse"];
  };
  "gameCenterDetails_gameCenterChallenges_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterChallengesResponse"];
  };
  "gameCenterDetails_gameCenterGroup_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterDetailGameCenterGroupLinkageResponse"];
  };
  "gameCenterDetails_gameCenterGroup_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases" | "versions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "include"?: Array<("gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "limit[gameCenterDetails]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[gameCenterLeaderboardsV2]"?: number; "limit[gameCenterLeaderboardSets]"?: number; "limit[gameCenterLeaderboardSetsV2]"?: number; "limit[gameCenterAchievements]"?: number; "limit[gameCenterAchievementsV2]"?: number; "limit[gameCenterActivities]"?: number; "limit[gameCenterChallenges]"?: number; }; };
    output: Schemas["GameCenterGroupResponse"];
  };
  "gameCenterDetails_gameCenterLeaderboardSets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterLeaderboardSetsLinkagesResponse"];
  };
  "gameCenterDetails_gameCenterLeaderboardSets_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailGameCenterLeaderboardSetsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterDetails_gameCenterLeaderboardSets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "limit[localizations]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetsResponse"];
  };
  "gameCenterDetails_gameCenterLeaderboardSetsV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterLeaderboardSetsV2LinkagesResponse"];
  };
  "gameCenterDetails_gameCenterLeaderboardSetsV2_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailGameCenterLeaderboardSetsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterDetails_gameCenterLeaderboardSetsV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterLeaderboardSetVersions]"?: Array<("version" | "state" | "leaderboardSet" | "localizations")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "limit[gameCenterLeaderboards]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetsV2Response"];
  };
  "gameCenterDetails_gameCenterLeaderboards_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterLeaderboardsLinkagesResponse"];
  };
  "gameCenterDetails_gameCenterLeaderboards_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailGameCenterLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterDetails_gameCenterLeaderboards_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardsResponse"];
  };
  "gameCenterDetails_gameCenterLeaderboardsV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailGameCenterLeaderboardsV2LinkagesResponse"];
  };
  "gameCenterDetails_gameCenterLeaderboardsV2_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterDetailGameCenterLeaderboardsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterDetails_gameCenterLeaderboardsV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "activity" | "challenge" | "versions")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterLeaderboardsV2Response"];
  };
  "gameCenterDetails_leaderboardReleases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailLeaderboardReleasesLinkagesResponse"];
  };
  "gameCenterDetails_leaderboardReleases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[live]"?: Array<string>; "filter[gameCenterLeaderboard]"?: Array<string>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterLeaderboard")>; }; };
    output: Schemas["GameCenterLeaderboardReleasesResponse"];
  };
  "gameCenterDetails_leaderboardSetReleases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterDetailLeaderboardSetReleasesLinkagesResponse"];
  };
  "gameCenterDetails_leaderboardSetReleases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[live]"?: Array<string>; "filter[gameCenterLeaderboardSet]"?: Array<string>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterLeaderboardSet")>; }; };
    output: Schemas["GameCenterLeaderboardSetReleasesResponse"];
  };
  "gameCenterEnabledVersions_compatibleVersions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterEnabledVersionCompatibleVersionsLinkagesResponse"];
  };
  "gameCenterEnabledVersions_compatibleVersions_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterEnabledVersionCompatibleVersionsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterEnabledVersions_compatibleVersions_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterEnabledVersionCompatibleVersionsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterEnabledVersions_compatibleVersions_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterEnabledVersionCompatibleVersionsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterEnabledVersions_compatibleVersions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[platform]"?: Array<("IOS" | "MAC_OS" | "TV_OS" | "VISION_OS")>; "filter[versionString]"?: Array<string>; "filter[app]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("versionString" | "-versionString")>; "fields[gameCenterEnabledVersions]"?: Array<("platform" | "versionString" | "iconAsset" | "compatibleVersions" | "app")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; "include"?: Array<("compatibleVersions" | "app")>; "limit[compatibleVersions]"?: number; }; };
    output: Schemas["GameCenterEnabledVersionsResponse"];
  };
  "gameCenterGroups_gameCenterAchievements_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterAchievementsLinkagesResponse"];
  };
  "gameCenterGroups_gameCenterAchievements_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterGroupGameCenterAchievementsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterGroups_gameCenterAchievements_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterAchievementLocalizations]"?: Array<("locale" | "name" | "beforeEarnedDescription" | "afterEarnedDescription" | "gameCenterAchievement" | "gameCenterAchievementImage")>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity")>; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterAchievementsResponse"];
  };
  "gameCenterGroups_gameCenterAchievementsV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterAchievementsV2LinkagesResponse"];
  };
  "gameCenterGroups_gameCenterAchievementsV2_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterGroupGameCenterAchievementsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterGroups_gameCenterAchievementsV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "activity" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterAchievementVersions]"?: Array<("version" | "state" | "achievement" | "localizations")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "activity" | "versions")>; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterAchievementsV2Response"];
  };
  "gameCenterGroups_gameCenterActivities_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterActivitiesLinkagesResponse"];
  };
  "gameCenterGroups_gameCenterActivities_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "limit[achievements]"?: number; "limit[achievementsV2]"?: number; "limit[leaderboards]"?: number; "limit[leaderboardsV2]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterActivitiesResponse"];
  };
  "gameCenterGroups_gameCenterChallenges_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterChallengesLinkagesResponse"];
  };
  "gameCenterGroups_gameCenterChallenges_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterChallengesResponse"];
  };
  "gameCenterGroups_gameCenterDetails_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterDetailsLinkagesResponse"];
  };
  "gameCenterGroups_gameCenterDetails_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[gameCenterAppVersions.enabled]"?: Array<string>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "fields[gameCenterAppVersions]"?: Array<("enabled" | "compatibilityVersions" | "appStoreVersion")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge" | "gameCenterScoreModerations" | "versions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases" | "versions")>; "fields[gameCenterAchievements]"?: Array<("referenceName" | "vendorIdentifier" | "points" | "showBeforeEarned" | "repeatable" | "archived" | "activityProperties" | "gameCenterDetail" | "gameCenterGroup" | "groupAchievement" | "localizations" | "releases" | "activity" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterAchievementReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterAchievement")>; "fields[gameCenterActivityVersionReleases]"?: Array<("version")>; "fields[gameCenterChallengeVersionReleases]"?: Array<("version")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "limit"?: number; "include"?: Array<("app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "challengesMinimumPlatformVersions")>; "limit[gameCenterAppVersions]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[gameCenterLeaderboardsV2]"?: number; "limit[gameCenterLeaderboardSets]"?: number; "limit[gameCenterLeaderboardSetsV2]"?: number; "limit[gameCenterAchievements]"?: number; "limit[gameCenterAchievementsV2]"?: number; "limit[gameCenterActivities]"?: number; "limit[gameCenterChallenges]"?: number; "limit[achievementReleases]"?: number; "limit[activityReleases]"?: number; "limit[challengeReleases]"?: number; "limit[leaderboardReleases]"?: number; "limit[leaderboardSetReleases]"?: number; "limit[challengesMinimumPlatformVersions]"?: number; }; };
    output: Schemas["GameCenterDetailsResponse"];
  };
  "gameCenterGroups_gameCenterLeaderboardSets_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterLeaderboardSetsLinkagesResponse"];
  };
  "gameCenterGroups_gameCenterLeaderboardSets_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterGroupGameCenterLeaderboardSetsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterGroups_gameCenterLeaderboardSets_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "limit[localizations]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetsResponse"];
  };
  "gameCenterGroups_gameCenterLeaderboardSetsV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterLeaderboardSetsV2LinkagesResponse"];
  };
  "gameCenterGroups_gameCenterLeaderboardSetsV2_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterGroupGameCenterLeaderboardSetsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterGroups_gameCenterLeaderboardSetsV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterLeaderboardSetVersions]"?: Array<("version" | "state" | "leaderboardSet" | "localizations")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "limit[gameCenterLeaderboards]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetsV2Response"];
  };
  "gameCenterGroups_gameCenterLeaderboards_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterLeaderboardsLinkagesResponse"];
  };
  "gameCenterGroups_gameCenterLeaderboards_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterGroupGameCenterLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterGroups_gameCenterLeaderboards_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardsResponse"];
  };
  "gameCenterGroups_gameCenterLeaderboardsV2_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterGroupGameCenterLeaderboardsV2LinkagesResponse"];
  };
  "gameCenterGroups_gameCenterLeaderboardsV2_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterGroupGameCenterLeaderboardsV2LinkagesRequest"]; };
    output: void;
  };
  "gameCenterGroups_gameCenterLeaderboardsV2_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "activity" | "challenge" | "versions")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterLeaderboardsV2Response"];
  };
  "gameCenterLeaderboardLocalizations_gameCenterLeaderboardImage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterLeaderboardLocalizationGameCenterLeaderboardImageLinkageResponse"];
  };
  "gameCenterLeaderboardLocalizations_gameCenterLeaderboardImage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterLeaderboardLocalization")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "include"?: Array<("gameCenterLeaderboardLocalization")>; }; };
    output: Schemas["GameCenterLeaderboardImageResponse"];
  };
  "gameCenterLeaderboardLocalizationsV2_image_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterLeaderboardLocalizationV2ImageLinkageResponse"];
  };
  "gameCenterLeaderboardLocalizationsV2_image_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "version" | "image")>; "include"?: Array<("localization")>; }; };
    output: Schemas["GameCenterLeaderboardImageV2Response"];
  };
  "gameCenterLeaderboardSetLocalizations_gameCenterLeaderboardSetImage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterLeaderboardSetLocalizationGameCenterLeaderboardSetImageLinkageResponse"];
  };
  "gameCenterLeaderboardSetLocalizations_gameCenterLeaderboardSetImage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterLeaderboardSetLocalization")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "include"?: Array<("gameCenterLeaderboardSetLocalization")>; }; };
    output: Schemas["GameCenterLeaderboardSetImageResponse"];
  };
  "gameCenterLeaderboardSetLocalizationsV2_image_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterLeaderboardSetLocalizationV2ImageLinkageResponse"];
  };
  "gameCenterLeaderboardSetLocalizationsV2_image_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "version" | "image")>; "include"?: Array<("localization")>; }; };
    output: Schemas["GameCenterLeaderboardSetImageV2Response"];
  };
  "gameCenterLeaderboardSetMemberLocalizations_gameCenterLeaderboard_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterLeaderboardSetMemberLocalizationGameCenterLeaderboardLinkageResponse"];
  };
  "gameCenterLeaderboardSetMemberLocalizations_gameCenterLeaderboard_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardResponse"];
  };
  "gameCenterLeaderboardSetMemberLocalizations_gameCenterLeaderboardSet_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterLeaderboardSetMemberLocalizationGameCenterLeaderboardSetLinkageResponse"];
  };
  "gameCenterLeaderboardSetMemberLocalizations_gameCenterLeaderboardSet_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "limit[localizations]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetResponse"];
  };
  "gameCenterLeaderboardSetVersionsV2_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetVersionV2LocalizationsLinkagesResponse"];
  };
  "gameCenterLeaderboardSetVersionsV2_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "version" | "image")>; "fields[gameCenterLeaderboardSetVersions]"?: Array<("version" | "state" | "leaderboardSet" | "localizations")>; "fields[gameCenterLeaderboardSetImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "limit"?: number; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterLeaderboardSetLocalizationsV2Response"];
  };
  "gameCenterLeaderboardSetsV2_gameCenterLeaderboards_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetV2GameCenterLeaderboardsLinkagesResponse"];
  };
  "gameCenterLeaderboardSetsV2_gameCenterLeaderboards_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetV2GameCenterLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardSetsV2_gameCenterLeaderboards_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetV2GameCenterLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardSetsV2_gameCenterLeaderboards_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetV2GameCenterLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardSetsV2_gameCenterLeaderboards_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "activity" | "challenge" | "versions")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[versions]"?: number; }; };
    output: Schemas["GameCenterLeaderboardsV2Response"];
  };
  "gameCenterLeaderboardSetsV2_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetV2VersionsLinkagesResponse"];
  };
  "gameCenterLeaderboardSetsV2_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetVersions]"?: Array<("version" | "state" | "leaderboardSet" | "localizations")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboards" | "versions")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "version" | "image")>; "limit"?: number; "include"?: Array<("leaderboardSet" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetVersionsV2Response"];
  };
  "gameCenterLeaderboardSets_gameCenterLeaderboards_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetGameCenterLeaderboardsLinkagesResponse"];
  };
  "gameCenterLeaderboardSets_gameCenterLeaderboards_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetGameCenterLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardSets_gameCenterLeaderboards_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetGameCenterLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardSets_gameCenterLeaderboards_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetGameCenterLeaderboardsLinkagesRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardSets_gameCenterLeaderboards_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[referenceName]"?: Array<string>; "filter[archived]"?: Array<string>; "filter[id]"?: Array<string>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardsResponse"];
  };
  "gameCenterLeaderboardSets_groupLeaderboardSet_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterLeaderboardSetGroupLeaderboardSetLinkageResponse"];
  };
  "gameCenterLeaderboardSets_groupLeaderboardSet_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardSetGroupLeaderboardSetLinkageRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardSets_groupLeaderboardSet_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "limit[localizations]"?: number; "limit[gameCenterLeaderboards]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetResponse"];
  };
  "gameCenterLeaderboardSets_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetLocalizationsLinkagesResponse"];
  };
  "gameCenterLeaderboardSets_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardSetLocalizations]"?: Array<("locale" | "name" | "gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboardSetImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterLeaderboardSetLocalization")>; "limit"?: number; "include"?: Array<("gameCenterLeaderboardSet" | "gameCenterLeaderboardSetImage")>; }; };
    output: Schemas["GameCenterLeaderboardSetLocalizationsResponse"];
  };
  "gameCenterLeaderboardSets_releases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardSetReleasesLinkagesResponse"];
  };
  "gameCenterLeaderboardSets_releases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[live]"?: Array<string>; "filter[gameCenterDetail]"?: Array<string>; "fields[gameCenterLeaderboardSetReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboardSet")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterLeaderboardSet")>; }; };
    output: Schemas["GameCenterLeaderboardSetReleasesResponse"];
  };
  "gameCenterLeaderboardVersionsV2_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardVersionV2LocalizationsLinkagesResponse"];
  };
  "gameCenterLeaderboardVersionsV2_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "version" | "image")>; "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "fields[gameCenterLeaderboardImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "localization")>; "limit"?: number; "include"?: Array<("version" | "image")>; }; };
    output: Schemas["GameCenterLeaderboardLocalizationsV2Response"];
  };
  "gameCenterLeaderboards_activity_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardActivityLinkageRequest"]; };
    output: void;
  };
  "gameCenterLeaderboards_challenge_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardChallengeLinkageRequest"]; };
    output: void;
  };
  "gameCenterLeaderboards_groupLeaderboard_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["GameCenterLeaderboardGroupLeaderboardLinkageResponse"];
  };
  "gameCenterLeaderboards_groupLeaderboard_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardGroupLeaderboardLinkageRequest"]; };
    output: void;
  };
  "gameCenterLeaderboards_groupLeaderboard_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterGroups]"?: Array<("referenceName" | "gameCenterDetails" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges")>; "fields[gameCenterLeaderboardSets]"?: Array<("referenceName" | "vendorIdentifier" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboardSet" | "localizations" | "gameCenterLeaderboards" | "releases")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterActivities]"?: Array<("referenceName" | "vendorIdentifier" | "playStyle" | "minimumPlayersCount" | "maximumPlayersCount" | "supportsPartyCode" | "archived" | "properties" | "gameCenterDetail" | "gameCenterGroup" | "achievements" | "achievementsV2" | "leaderboards" | "leaderboardsV2" | "versions")>; "fields[gameCenterChallenges]"?: Array<("referenceName" | "vendorIdentifier" | "archived" | "challengeType" | "repeatable" | "gameCenterDetail" | "gameCenterGroup" | "versions" | "leaderboard" | "leaderboardV2")>; "include"?: Array<("gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit[gameCenterLeaderboardSets]"?: number; "limit[localizations]"?: number; "limit[releases]"?: number; }; };
    output: Schemas["GameCenterLeaderboardResponse"];
  };
  "gameCenterLeaderboards_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardLocalizationsLinkagesResponse"];
  };
  "gameCenterLeaderboards_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "fields[gameCenterLeaderboardImages]"?: Array<("fileSize" | "fileName" | "imageAsset" | "uploadOperations" | "assetDeliveryState" | "gameCenterLeaderboardLocalization")>; "limit"?: number; "include"?: Array<("gameCenterLeaderboard" | "gameCenterLeaderboardImage")>; }; };
    output: Schemas["GameCenterLeaderboardLocalizationsResponse"];
  };
  "gameCenterLeaderboards_releases_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardReleasesLinkagesResponse"];
  };
  "gameCenterLeaderboards_releases_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[live]"?: Array<string>; "filter[gameCenterDetail]"?: Array<string>; "fields[gameCenterLeaderboardReleases]"?: Array<("live" | "gameCenterDetail" | "gameCenterLeaderboard")>; "fields[gameCenterDetails]"?: Array<("arcadeEnabled" | "challengeEnabled" | "app" | "gameCenterAppVersions" | "gameCenterGroup" | "gameCenterLeaderboards" | "gameCenterLeaderboardsV2" | "gameCenterLeaderboardSets" | "gameCenterLeaderboardSetsV2" | "gameCenterAchievements" | "gameCenterAchievementsV2" | "gameCenterActivities" | "gameCenterChallenges" | "defaultLeaderboard" | "defaultLeaderboardV2" | "defaultGroupLeaderboard" | "defaultGroupLeaderboardV2" | "achievementReleases" | "activityReleases" | "challengeReleases" | "leaderboardReleases" | "leaderboardSetReleases" | "blockedPlayers" | "challengesMinimumPlatformVersions")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "groupLeaderboard" | "gameCenterLeaderboardSets" | "localizations" | "releases" | "activity" | "challenge")>; "limit"?: number; "include"?: Array<("gameCenterDetail" | "gameCenterLeaderboard")>; }; };
    output: Schemas["GameCenterLeaderboardReleasesResponse"];
  };
  "gameCenterLeaderboardsV2_activity_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardV2ActivityLinkageRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardsV2_challenge_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["GameCenterLeaderboardV2ChallengeLinkageRequest"]; };
    output: void;
  };
  "gameCenterLeaderboardsV2_gameCenterScoreModerations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardV2GameCenterScoreModerationsLinkagesResponse"];
  };
  "gameCenterLeaderboardsV2_gameCenterScoreModerations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "exists[blocked]"?: boolean; "fields[gameCenterScoreModerations]"?: Array<("rank" | "score" | "submittedDate" | "blocked" | "preReleased" | "context" | "challengeIds" | "player")>; "fields[gameCenterDetailPlayers]"?: Array<("nickname" | "blocked" | "bundleId")>; "limit"?: number; "include"?: Array<("player")>; }; };
    output: Schemas["GameCenterScoreModerationsResponse"];
  };
  "gameCenterLeaderboardsV2_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterLeaderboardV2VersionsLinkagesResponse"];
  };
  "gameCenterLeaderboardsV2_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "fields[gameCenterLeaderboards]"?: Array<("defaultFormatter" | "referenceName" | "vendorIdentifier" | "submissionType" | "scoreSortType" | "scoreRangeStart" | "scoreRangeEnd" | "recurrenceStartDate" | "recurrenceDuration" | "recurrenceRule" | "archived" | "activityProperties" | "visibility" | "gameCenterDetail" | "gameCenterGroup" | "gameCenterLeaderboardSets" | "gameCenterScoreModerations" | "activity" | "challenge" | "versions")>; "fields[gameCenterLeaderboardLocalizations]"?: Array<("locale" | "name" | "formatterOverride" | "formatterSuffix" | "formatterSuffixSingular" | "description" | "version" | "image")>; "limit"?: number; "include"?: Array<("leaderboard" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["GameCenterLeaderboardVersionsV2Response"];
  };
  "gameCenterMatchmakingRuleSets_matchmakingQueues_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingRuleSetMatchmakingQueuesLinkagesResponse"];
  };
  "gameCenterMatchmakingRuleSets_matchmakingQueues_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterMatchmakingQueues]"?: Array<("referenceName" | "classicMatchmakingBundleIds" | "ruleSet" | "experimentRuleSet")>; "fields[gameCenterMatchmakingRuleSets]"?: Array<("referenceName" | "ruleLanguageVersion" | "minPlayers" | "maxPlayers" | "teams" | "rules" | "matchmakingQueues")>; "limit"?: number; "include"?: Array<("ruleSet" | "experimentRuleSet")>; }; };
    output: Schemas["GameCenterMatchmakingQueuesResponse"];
  };
  "gameCenterMatchmakingRuleSets_rules_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingRuleSetRulesLinkagesResponse"];
  };
  "gameCenterMatchmakingRuleSets_rules_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterMatchmakingRules]"?: Array<("referenceName" | "description" | "type" | "expression" | "weight")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingRulesResponse"];
  };
  "gameCenterMatchmakingRuleSets_teams_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingRuleSetTeamsLinkagesResponse"];
  };
  "gameCenterMatchmakingRuleSets_teams_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[gameCenterMatchmakingTeams]"?: Array<("referenceName" | "minPlayers" | "maxPlayers")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingTeamsResponse"];
  };
  "inAppPurchaseAvailabilities_availableTerritories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseAvailabilityAvailableTerritoriesLinkagesResponse"];
  };
  "inAppPurchaseAvailabilities_availableTerritories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[territories]"?: Array<("currency")>; "limit"?: number; }; };
    output: Schemas["TerritoriesResponse"];
  };
  "inAppPurchaseOfferCodeOneTimeUseCodes_values_getToOneRelated": {
    input: { path: { "id": string; }; };
    output: Schemas["csv"];
  };
  "inAppPurchaseOfferCodes_customCodes_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseOfferCodeCustomCodesLinkagesResponse"];
  };
  "inAppPurchaseOfferCodes_customCodes_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseOfferCodeCustomCodes]"?: Array<("customCode" | "numberOfCodes" | "createdDate" | "expirationDate" | "active" | "createdByActor" | "deactivatedByActor")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "limit"?: number; "include"?: Array<("createdByActor" | "deactivatedByActor")>; }; };
    output: Schemas["InAppPurchaseOfferCodeCustomCodesResponse"];
  };
  "inAppPurchaseOfferCodes_oneTimeUseCodes_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseOfferCodeOneTimeUseCodesLinkagesResponse"];
  };
  "inAppPurchaseOfferCodes_oneTimeUseCodes_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseOfferCodeOneTimeUseCodes]"?: Array<("numberOfCodes" | "createdDate" | "expirationDate" | "active" | "environment" | "values" | "createdByActor" | "deactivatedByActor")>; "fields[actors]"?: Array<("actorType" | "userFirstName" | "userLastName" | "userEmail" | "apiKeyId")>; "limit"?: number; "include"?: Array<("createdByActor" | "deactivatedByActor")>; }; };
    output: Schemas["InAppPurchaseOfferCodeOneTimeUseCodesResponse"];
  };
  "inAppPurchaseOfferCodes_prices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseOfferCodePricesLinkagesResponse"];
  };
  "inAppPurchaseOfferCodes_prices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[inAppPurchaseOfferPrices]"?: Array<("territory" | "pricePoint")>; "fields[territories]"?: Array<("currency")>; "fields[inAppPurchasePricePoints]"?: Array<("customerPrice" | "proceeds" | "territory" | "equalizations")>; "limit"?: number; "include"?: Array<("territory" | "pricePoint")>; }; };
    output: Schemas["InAppPurchaseOfferPricesResponse"];
  };
  "inAppPurchasePricePoints_equalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchasePricePointEqualizationsLinkagesResponse"];
  };
  "inAppPurchasePricePoints_equalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "filter[inAppPurchaseV2]"?: Array<string>; "fields[inAppPurchasePricePoints]"?: Array<("customerPrice" | "proceeds" | "territory" | "equalizations")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territory")>; }; };
    output: Schemas["InAppPurchasePricePointsResponse"];
  };
  "inAppPurchasePriceSchedules_automaticPrices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchasePriceScheduleAutomaticPricesLinkagesResponse"];
  };
  "inAppPurchasePriceSchedules_automaticPrices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[inAppPurchasePrices]"?: Array<("startDate" | "endDate" | "manual" | "inAppPurchasePricePoint" | "territory")>; "fields[inAppPurchasePricePoints]"?: Array<("customerPrice" | "proceeds" | "territory" | "equalizations")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("inAppPurchasePricePoint" | "territory")>; }; };
    output: Schemas["InAppPurchasePricesResponse"];
  };
  "inAppPurchasePriceSchedules_baseTerritory_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["InAppPurchasePriceScheduleBaseTerritoryLinkageResponse"];
  };
  "inAppPurchasePriceSchedules_baseTerritory_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[territories]"?: Array<("currency")>; }; };
    output: Schemas["TerritoryResponse"];
  };
  "inAppPurchasePriceSchedules_manualPrices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchasePriceScheduleManualPricesLinkagesResponse"];
  };
  "inAppPurchasePriceSchedules_manualPrices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[inAppPurchasePrices]"?: Array<("startDate" | "endDate" | "manual" | "inAppPurchasePricePoint" | "territory")>; "fields[inAppPurchasePricePoints]"?: Array<("customerPrice" | "proceeds" | "territory" | "equalizations")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("inAppPurchasePricePoint" | "territory")>; }; };
    output: Schemas["InAppPurchasePricesResponse"];
  };
  "inAppPurchaseVersions_image_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["InAppPurchaseVersionImageLinkageResponse"];
  };
  "inAppPurchaseVersions_image_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["InAppPurchaseImageV2Response"];
  };
  "inAppPurchaseVersions_images_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseVersionImagesLinkagesResponse"];
  };
  "inAppPurchaseVersions_images_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "limit"?: number; }; };
    output: Schemas["InAppPurchaseImagesV2Response"];
  };
  "inAppPurchaseVersions_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseVersionLocalizationsLinkagesResponse"];
  };
  "inAppPurchaseVersions_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseLocalizations]"?: Array<("name" | "locale" | "description" | "version")>; "fields[inAppPurchaseVersions]"?: Array<("version" | "state" | "inAppPurchase" | "image" | "images" | "localizations")>; "limit"?: number; "include"?: Array<("version")>; }; };
    output: Schemas["InAppPurchaseLocalizationsV2Response"];
  };
  "inAppPurchasesV2_appStoreReviewScreenshot_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["InAppPurchaseV2AppStoreReviewScreenshotLinkageResponse"];
  };
  "inAppPurchasesV2_appStoreReviewScreenshot_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "inAppPurchaseV2")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "include"?: Array<("inAppPurchaseV2")>; }; };
    output: Schemas["InAppPurchaseAppStoreReviewScreenshotResponse"];
  };
  "inAppPurchasesV2_content_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["InAppPurchaseV2ContentLinkageResponse"];
  };
  "inAppPurchasesV2_content_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseContents]"?: Array<("fileName" | "fileSize" | "url" | "lastModifiedDate" | "inAppPurchaseV2")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "include"?: Array<("inAppPurchaseV2")>; }; };
    output: Schemas["InAppPurchaseContentResponse"];
  };
  "inAppPurchasesV2_iapPriceSchedule_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["InAppPurchaseV2IapPriceScheduleLinkageResponse"];
  };
  "inAppPurchasesV2_iapPriceSchedule_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchasePriceSchedules]"?: Array<("baseTerritory" | "manualPrices" | "automaticPrices")>; "fields[territories]"?: Array<("currency")>; "fields[inAppPurchasePrices]"?: Array<("startDate" | "endDate" | "manual" | "inAppPurchasePricePoint" | "territory")>; "include"?: Array<("baseTerritory" | "manualPrices" | "automaticPrices")>; "limit[manualPrices]"?: number; "limit[automaticPrices]"?: number; }; };
    output: Schemas["InAppPurchasePriceScheduleResponse"];
  };
  "inAppPurchasesV2_images_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseV2ImagesLinkagesResponse"];
  };
  "inAppPurchasesV2_images_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "inAppPurchase")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "limit"?: number; "include"?: Array<("inAppPurchase")>; }; };
    output: Schemas["InAppPurchaseImagesResponse"];
  };
  "inAppPurchasesV2_inAppPurchaseAvailability_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["InAppPurchaseV2InAppPurchaseAvailabilityLinkageResponse"];
  };
  "inAppPurchasesV2_inAppPurchaseAvailability_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("availableTerritories")>; "limit[availableTerritories]"?: number; }; };
    output: Schemas["InAppPurchaseAvailabilityResponse"];
  };
  "inAppPurchasesV2_inAppPurchaseLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseV2InAppPurchaseLocalizationsLinkagesResponse"];
  };
  "inAppPurchasesV2_inAppPurchaseLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[inAppPurchaseLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "inAppPurchaseV2")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "limit"?: number; "include"?: Array<("inAppPurchaseV2")>; }; };
    output: Schemas["InAppPurchaseLocalizationsResponse"];
  };
  "inAppPurchasesV2_offerCodes_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseV2OfferCodesLinkagesResponse"];
  };
  "inAppPurchasesV2_offerCodes_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[inAppPurchaseOfferCodes]"?: Array<("name" | "customerEligibilities" | "productionCodeCount" | "sandboxCodeCount" | "active" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[inAppPurchaseOfferCodeOneTimeUseCodes]"?: Array<("numberOfCodes" | "createdDate" | "expirationDate" | "active" | "environment" | "values" | "createdByActor" | "deactivatedByActor")>; "fields[inAppPurchaseOfferCodeCustomCodes]"?: Array<("customCode" | "numberOfCodes" | "createdDate" | "expirationDate" | "active" | "createdByActor" | "deactivatedByActor")>; "fields[inAppPurchaseOfferPrices]"?: Array<("territory" | "pricePoint")>; "limit"?: number; "include"?: Array<("oneTimeUseCodes" | "customCodes" | "prices")>; "limit[oneTimeUseCodes]"?: number; "limit[customCodes]"?: number; "limit[prices]"?: number; }; };
    output: Schemas["InAppPurchaseOfferCodesResponse"];
  };
  "inAppPurchasesV2_pricePoints_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseV2PricePointsLinkagesResponse"];
  };
  "inAppPurchasesV2_pricePoints_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[inAppPurchasePricePoints]"?: Array<("customerPrice" | "proceeds" | "territory" | "equalizations")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territory")>; }; };
    output: Schemas["InAppPurchasePricePointsResponse"];
  };
  "inAppPurchasesV2_promotedPurchase_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["InAppPurchaseV2PromotedPurchaseLinkageResponse"];
  };
  "inAppPurchasesV2_promotedPurchase_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("inAppPurchaseV2" | "subscription")>; }; };
    output: Schemas["PromotedPurchaseResponse"];
  };
  "inAppPurchasesV2_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["InAppPurchaseV2VersionsLinkagesResponse"];
  };
  "inAppPurchasesV2_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[state]"?: Array<("PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REPLACED_WITH_NEW_VERSION" | "REJECTED" | "DEVELOPER_REJECTED")>; "fields[inAppPurchaseVersions]"?: Array<("version" | "state" | "inAppPurchase" | "image" | "images" | "localizations")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[inAppPurchaseImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "fields[inAppPurchaseLocalizations]"?: Array<("name" | "locale" | "description" | "version")>; "limit"?: number; "include"?: Array<("inAppPurchase" | "image" | "images" | "localizations")>; "limit[images]"?: number; "limit[localizations]"?: number; }; };
    output: Schemas["InAppPurchaseVersionsResponse"];
  };
  "merchantIds_certificates_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["MerchantIdCertificatesLinkagesResponse"];
  };
  "merchantIds_certificates_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[displayName]"?: Array<string>; "filter[certificateType]"?: Array<("APPLE_PAY" | "APPLE_PAY_MERCHANT_IDENTITY" | "APPLE_PAY_PSP_IDENTITY" | "APPLE_PAY_RSA" | "DEVELOPER_ID_KEXT" | "DEVELOPER_ID_KEXT_G2" | "DEVELOPER_ID_APPLICATION" | "DEVELOPER_ID_APPLICATION_G2" | "DEVELOPMENT" | "DISTRIBUTION" | "IDENTITY_ACCESS" | "IOS_DEVELOPMENT" | "IOS_DISTRIBUTION" | "MAC_APP_DISTRIBUTION" | "MAC_INSTALLER_DISTRIBUTION" | "MAC_APP_DEVELOPMENT" | "PASS_TYPE_ID" | "PASS_TYPE_ID_WITH_NFC")>; "filter[serialNumber]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("displayName" | "-displayName" | "certificateType" | "-certificateType" | "serialNumber" | "-serialNumber" | "id" | "-id")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "fields[passTypeIds]"?: Array<("name" | "identifier" | "certificates")>; "limit"?: number; "include"?: Array<("passTypeId")>; }; };
    output: Schemas["CertificatesResponse"];
  };
  "passTypeIds_certificates_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["PassTypeIdCertificatesLinkagesResponse"];
  };
  "passTypeIds_certificates_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[displayName]"?: Array<string>; "filter[certificateType]"?: Array<("APPLE_PAY" | "APPLE_PAY_MERCHANT_IDENTITY" | "APPLE_PAY_PSP_IDENTITY" | "APPLE_PAY_RSA" | "DEVELOPER_ID_KEXT" | "DEVELOPER_ID_KEXT_G2" | "DEVELOPER_ID_APPLICATION" | "DEVELOPER_ID_APPLICATION_G2" | "DEVELOPMENT" | "DISTRIBUTION" | "IDENTITY_ACCESS" | "IOS_DEVELOPMENT" | "IOS_DISTRIBUTION" | "MAC_APP_DISTRIBUTION" | "MAC_INSTALLER_DISTRIBUTION" | "MAC_APP_DEVELOPMENT" | "PASS_TYPE_ID" | "PASS_TYPE_ID_WITH_NFC")>; "filter[serialNumber]"?: Array<string>; "filter[id]"?: Array<string>; "sort"?: Array<("displayName" | "-displayName" | "certificateType" | "-certificateType" | "serialNumber" | "-serialNumber" | "id" | "-id")>; "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "fields[passTypeIds]"?: Array<("name" | "identifier" | "certificates")>; "limit"?: number; "include"?: Array<("passTypeId")>; }; };
    output: Schemas["CertificatesResponse"];
  };
  "preReleaseVersions_app_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["PrereleaseVersionAppLinkageResponse"];
  };
  "preReleaseVersions_app_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; }; };
    output: Schemas["AppWithoutIncludesResponse"];
  };
  "preReleaseVersions_builds_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["PrereleaseVersionBuildsLinkagesResponse"];
  };
  "preReleaseVersions_builds_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[builds]"?: Array<("version" | "uploadedDate" | "expirationDate" | "expired" | "minOsVersion" | "lsMinimumSystemVersion" | "computedMinMacOsVersion" | "computedMinVisionOsVersion" | "iconAssetToken" | "processingState" | "buildAudienceType" | "usesNonExemptEncryption" | "preReleaseVersion" | "individualTesters" | "betaGroups" | "betaBuildLocalizations" | "appEncryptionDeclaration" | "betaAppReviewSubmission" | "app" | "buildBetaDetail" | "appStoreVersion" | "icons" | "buildBundles" | "buildUpload" | "perfPowerMetrics" | "diagnosticSignatures")>; "limit"?: number; }; };
    output: Schemas["BuildsWithoutIncludesResponse"];
  };
  "profiles_bundleId_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["ProfileBundleIdLinkageResponse"];
  };
  "profiles_bundleId_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[bundleIds]"?: Array<("name" | "platform" | "identifier" | "seedId" | "profiles" | "bundleIdCapabilities" | "app")>; }; };
    output: Schemas["BundleIdWithoutIncludesResponse"];
  };
  "profiles_certificates_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["ProfileCertificatesLinkagesResponse"];
  };
  "profiles_certificates_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[certificates]"?: Array<("name" | "certificateType" | "displayName" | "serialNumber" | "platform" | "expirationDate" | "certificateContent" | "activated" | "passTypeId")>; "limit"?: number; }; };
    output: Schemas["CertificatesWithoutIncludesResponse"];
  };
  "profiles_devices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["ProfileDevicesLinkagesResponse"];
  };
  "profiles_devices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[devices]"?: Array<("name" | "platform" | "udid" | "deviceClass" | "status" | "model" | "addedDate")>; "limit"?: number; }; };
    output: Schemas["DevicesWithoutIncludesResponse"];
  };
  "retentionMessageVersions_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["RetentionMessageVersionLocalizationsLinkagesResponse"];
  };
  "retentionMessageVersions_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[retentionMessageLocalizations]"?: Array<("locale" | "header" | "body" | "retentionMessageVersion")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "limit"?: number; "include"?: Array<("retentionMessageVersion")>; }; };
    output: Schemas["RetentionMessageLocalizationsResponse"];
  };
  "retentionMessageVersions_placement_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["RetentionMessageVersionPlacementLinkageResponse"];
  };
  "retentionMessageVersions_placement_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[appEventLocalizations]"?: Array<("locale" | "name" | "shortDescription" | "longDescription" | "appEvent" | "appEventScreenshots" | "appEventVideoClips" | "placements")>; "fields[appStoreVersionLocalizations]"?: Array<("description" | "locale" | "keywords" | "marketingUrl" | "promotionalText" | "supportUrl" | "whatsNew" | "appStoreVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appCustomProductPageLocalizations]"?: Array<("locale" | "promotionalText" | "appCustomProductPageVersion" | "appScreenshotSets" | "appPreviewSets" | "searchKeywords" | "placements")>; "fields[appStoreVersionExperimentTreatmentLocalizations]"?: Array<("locale" | "appStoreVersionExperimentTreatment" | "appScreenshotSets" | "appPreviewSets" | "placements")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "include"?: Array<("image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; }; };
    output: Schemas["AppAssetLibraryPlacementResponse"];
  };
  "retentionMessages_subscriptions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["RetentionMessageSubscriptionsLinkagesResponse"];
  };
  "retentionMessages_subscriptions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[productId]"?: Array<string>; "filter[name]"?: Array<string>; "filter[state]"?: Array<("MISSING_METADATA" | "READY_TO_SUBMIT" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "DEVELOPER_ACTION_NEEDED" | "PENDING_BINARY_APPROVAL" | "APPROVED" | "DEVELOPER_REMOVED_FROM_SALE" | "REMOVED_FROM_SALE" | "REJECTED")>; "sort"?: Array<("name" | "-name")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "subscription")>; "fields[subscriptionAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "subscription")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[subscriptionIntroductoryOffers]"?: Array<("startDate" | "endDate" | "duration" | "offerMode" | "numberOfPeriods" | "targetSubscriptionPlanType" | "subscription" | "territory" | "subscriptionPricePoint")>; "fields[subscriptionPromotionalOffers]"?: Array<("duration" | "name" | "numberOfPeriods" | "offerCode" | "offerMode" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[subscriptionPrices]"?: Array<("startDate" | "preserved" | "planType" | "territory" | "subscriptionPricePoint" | "additionalPriceTiers")>; "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[subscriptionAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[winBackOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityTimeSinceLastSubscribedInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "startDate" | "endDate" | "priority" | "promotionIntent" | "targetSubscriptionPlanType" | "prices")>; "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "subscription")>; "fields[subscriptionPlanAvailabilities]"?: Array<("availableInNewTerritories" | "planType" | "availableTerritories")>; "fields[subscriptionVersions]"?: Array<("version" | "state" | "subscription" | "image" | "images" | "localizations")>; "fields[retentionOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "limit"?: number; "include"?: Array<("subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "limit[subscriptionLocalizations]"?: number; "limit[introductoryOffers]"?: number; "limit[promotionalOffers]"?: number; "limit[offerCodes]"?: number; "limit[prices]"?: number; "limit[winBackOffers]"?: number; "limit[images]"?: number; "limit[planAvailabilities]"?: number; "limit[versions]"?: number; "limit[retentionOffers]"?: number; "limit[retentionMessageOffers]"?: number; }; };
    output: Schemas["SubscriptionsResponse"];
  };
  "retentionMessages_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["RetentionMessageVersionsLinkagesResponse"];
  };
  "retentionMessages_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "fields[retentionMessageLocalizations]"?: Array<("locale" | "header" | "body" | "retentionMessageVersion")>; "fields[appAssetLibraryPlacements]"?: Array<("mediaType" | "placementType" | "placementGroup" | "createdDate" | "lastModifiedDate" | "state" | "stateDetails" | "image" | "video" | "appEventLocalization" | "appStoreVersionLocalization" | "appCustomProductPageLocalization" | "appStoreVersionExperimentTreatmentLocalization" | "retentionMessageVersion")>; "limit"?: number; "include"?: Array<("retentionMessage" | "localizations" | "placement")>; "limit[localizations]"?: number; }; };
    output: Schemas["RetentionMessageVersionsResponse"];
  };
  "retentionOffers_prices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["RetentionOfferPricesLinkagesResponse"];
  };
  "retentionOffers_prices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[retentionOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "fields[territories]"?: Array<("currency")>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "limit"?: number; "include"?: Array<("territory" | "subscriptionPricePoint")>; }; };
    output: Schemas["RetentionOfferPricesResponse"];
  };
  "reviewSubmissions_items_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["ReviewSubmissionItemsLinkagesResponse"];
  };
  "reviewSubmissions_items_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[reviewSubmissionItems]"?: Array<("state" | "appStoreVersion" | "appCustomProductPageVersion" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appEvent" | "appAssetLibraryImage" | "appAssetLibraryVideo" | "backgroundAssetVersion" | "gameCenterAchievementVersion" | "gameCenterActivityVersion" | "gameCenterChallengeVersion" | "gameCenterLeaderboardSetVersion" | "gameCenterLeaderboardVersion" | "inAppPurchaseVersion" | "subscriptionVersion" | "subscriptionGroupVersion" | "retentionMessageVersion")>; "fields[appStoreVersions]"?: Array<("platform" | "versionString" | "appStoreState" | "appVersionState" | "copyright" | "reviewType" | "releaseType" | "earliestReleaseDate" | "usesIdfa" | "downloadable" | "createdDate" | "app" | "appStoreVersionLocalizations" | "build" | "appStoreVersionPhasedRelease" | "gameCenterAppVersion" | "routingAppCoverage" | "appStoreReviewDetail" | "appStoreVersionSubmission" | "appClipDefaultExperience" | "appStoreVersionExperiments" | "appStoreVersionExperimentsV2" | "customerReviews" | "alternativeDistributionPackage")>; "fields[appCustomProductPageVersions]"?: Array<("version" | "state" | "deepLink" | "appCustomProductPage" | "appCustomProductPageLocalizations")>; "fields[appStoreVersionExperiments]"?: Array<("name" | "trafficProportion" | "state" | "reviewRequired" | "startDate" | "endDate" | "appStoreVersion" | "appStoreVersionExperimentTreatments" | "platform" | "app" | "latestControlVersion" | "controlVersions")>; "fields[appEvents]"?: Array<("referenceName" | "badge" | "eventState" | "deepLink" | "purchaseRequirement" | "primaryLocale" | "priority" | "purpose" | "territorySchedules" | "archivedTerritorySchedules" | "localizations")>; "fields[appAssetLibraryImages]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "imageAsset" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "placements")>; "fields[appAssetLibraryVideos]"?: Array<("category" | "createdDate" | "lastModifiedDate" | "fileName" | "fileSize" | "previewFrameImage" | "previewFrameTimeCode" | "referenceName" | "specId" | "state" | "stateDetails" | "uploadOperations" | "videoAsset" | "placements")>; "fields[backgroundAssetVersions]"?: Array<("createdDate" | "platforms" | "state" | "stateDetails" | "version" | "locale" | "backgroundAsset" | "internalBetaRelease" | "externalBetaRelease" | "appStoreRelease" | "assetFile" | "manifestFile" | "backgroundAssetUploadFiles")>; "fields[gameCenterAchievementVersions]"?: Array<("version" | "state" | "achievement" | "localizations")>; "fields[gameCenterActivityVersions]"?: Array<("version" | "state" | "fallbackUrl" | "activity" | "localizations" | "defaultImage" | "releases")>; "fields[gameCenterChallengeVersions]"?: Array<("version" | "state" | "challenge" | "localizations" | "releases" | "defaultImage")>; "fields[gameCenterLeaderboardSetVersions]"?: Array<("version" | "state" | "leaderboardSet" | "localizations")>; "fields[gameCenterLeaderboardVersions]"?: Array<("version" | "state" | "leaderboard" | "localizations")>; "fields[inAppPurchaseVersions]"?: Array<("version" | "state" | "inAppPurchase" | "image" | "images" | "localizations")>; "fields[subscriptionVersions]"?: Array<("version" | "state" | "subscription" | "image" | "images" | "localizations")>; "fields[subscriptionGroupVersions]"?: Array<("version" | "state" | "subscriptionGroup" | "localizations")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "limit"?: number; "include"?: Array<("appStoreVersion" | "appCustomProductPageVersion" | "appStoreVersionExperiment" | "appStoreVersionExperimentV2" | "appEvent" | "appAssetLibraryImage" | "appAssetLibraryVideo" | "backgroundAssetVersion" | "gameCenterAchievementVersion" | "gameCenterActivityVersion" | "gameCenterChallengeVersion" | "gameCenterLeaderboardSetVersion" | "gameCenterLeaderboardVersion" | "inAppPurchaseVersion" | "subscriptionVersion" | "subscriptionGroupVersion" | "retentionMessageVersion")>; }; };
    output: Schemas["ReviewSubmissionItemsResponse"];
  };
  "scmProviders_repositories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["ScmProviderRepositoriesLinkagesResponse"];
  };
  "scmProviders_repositories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[id]"?: Array<string>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "fields[scmProviders]"?: Array<("scmProviderType" | "url" | "repositories")>; "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "limit"?: number; "include"?: Array<("scmProvider" | "defaultBranch")>; }; };
    output: Schemas["ScmRepositoriesResponse"];
  };
  "scmRepositories_gitReferences_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["ScmRepositoryGitReferencesLinkagesResponse"];
  };
  "scmRepositories_gitReferences_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[scmGitReferences]"?: Array<("name" | "canonicalName" | "isDeleted" | "kind" | "repository")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "limit"?: number; "include"?: Array<("repository")>; }; };
    output: Schemas["ScmGitReferencesResponse"];
  };
  "scmRepositories_pullRequests_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["ScmRepositoryPullRequestsLinkagesResponse"];
  };
  "scmRepositories_pullRequests_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[scmPullRequests]"?: Array<("title" | "number" | "webUrl" | "sourceRepositoryOwner" | "sourceRepositoryName" | "sourceBranchName" | "destinationRepositoryOwner" | "destinationRepositoryName" | "destinationBranchName" | "isClosed" | "isCrossRepository" | "repository")>; "fields[scmRepositories]"?: Array<("lastAccessedDate" | "httpCloneUrl" | "sshCloneUrl" | "ownerName" | "repositoryName" | "scmProvider" | "defaultBranch" | "gitReferences" | "pullRequests")>; "limit"?: number; "include"?: Array<("repository")>; }; };
    output: Schemas["ScmPullRequestsResponse"];
  };
  "subscriptionAvailabilities_availableTerritories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionAvailabilityAvailableTerritoriesLinkagesResponse"];
  };
  "subscriptionAvailabilities_availableTerritories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[territories]"?: Array<("currency")>; "limit"?: number; }; };
    output: Schemas["TerritoriesResponse"];
  };
  "subscriptionGroupVersions_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionGroupVersionLocalizationsLinkagesResponse"];
  };
  "subscriptionGroupVersions_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionGroupLocalizations]"?: Array<("name" | "customAppName" | "locale" | "version")>; "fields[subscriptionGroupVersions]"?: Array<("version" | "state" | "subscriptionGroup" | "localizations")>; "limit"?: number; "include"?: Array<("version")>; }; };
    output: Schemas["SubscriptionGroupLocalizationsV2Response"];
  };
  "subscriptionGroups_subscriptionGroupLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionGroupSubscriptionGroupLocalizationsLinkagesResponse"];
  };
  "subscriptionGroups_subscriptionGroupLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionGroupLocalizations]"?: Array<("name" | "customAppName" | "locale" | "state" | "subscriptionGroup")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "limit"?: number; "include"?: Array<("subscriptionGroup")>; }; };
    output: Schemas["SubscriptionGroupLocalizationsResponse"];
  };
  "subscriptionGroups_subscriptions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionGroupSubscriptionsLinkagesResponse"];
  };
  "subscriptionGroups_subscriptions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[productId]"?: Array<string>; "filter[name]"?: Array<string>; "filter[state]"?: Array<("MISSING_METADATA" | "READY_TO_SUBMIT" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "DEVELOPER_ACTION_NEEDED" | "PENDING_BINARY_APPROVAL" | "APPROVED" | "DEVELOPER_REMOVED_FROM_SALE" | "REMOVED_FROM_SALE" | "REJECTED")>; "sort"?: Array<("name" | "-name")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "subscription")>; "fields[subscriptionAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "subscription")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[subscriptionIntroductoryOffers]"?: Array<("startDate" | "endDate" | "duration" | "offerMode" | "numberOfPeriods" | "targetSubscriptionPlanType" | "subscription" | "territory" | "subscriptionPricePoint")>; "fields[subscriptionPromotionalOffers]"?: Array<("duration" | "name" | "numberOfPeriods" | "offerCode" | "offerMode" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[subscriptionPrices]"?: Array<("startDate" | "preserved" | "planType" | "territory" | "subscriptionPricePoint" | "additionalPriceTiers")>; "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[subscriptionAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[winBackOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityTimeSinceLastSubscribedInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "startDate" | "endDate" | "priority" | "promotionIntent" | "targetSubscriptionPlanType" | "prices")>; "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "subscription")>; "fields[subscriptionPlanAvailabilities]"?: Array<("availableInNewTerritories" | "planType" | "availableTerritories")>; "fields[subscriptionVersions]"?: Array<("version" | "state" | "subscription" | "image" | "images" | "localizations")>; "fields[retentionOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "limit"?: number; "include"?: Array<("subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "limit[subscriptionLocalizations]"?: number; "limit[introductoryOffers]"?: number; "limit[promotionalOffers]"?: number; "limit[offerCodes]"?: number; "limit[prices]"?: number; "limit[winBackOffers]"?: number; "limit[images]"?: number; "limit[planAvailabilities]"?: number; "limit[versions]"?: number; "limit[retentionOffers]"?: number; "limit[retentionMessageOffers]"?: number; }; };
    output: Schemas["SubscriptionsResponse"];
  };
  "subscriptionGroups_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionGroupVersionsLinkagesResponse"];
  };
  "subscriptionGroups_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[state]"?: Array<("PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REPLACED_WITH_NEW_VERSION" | "REJECTED" | "DEVELOPER_REJECTED")>; "fields[subscriptionGroupVersions]"?: Array<("version" | "state" | "subscriptionGroup" | "localizations")>; "fields[subscriptionGroups]"?: Array<("referenceName" | "subscriptions" | "subscriptionGroupLocalizations" | "versions")>; "fields[subscriptionGroupLocalizations]"?: Array<("name" | "customAppName" | "locale" | "version")>; "limit"?: number; "include"?: Array<("subscriptionGroup" | "localizations")>; "limit[localizations]"?: number; }; };
    output: Schemas["SubscriptionGroupVersionsResponse"];
  };
  "subscriptionOfferCodeOneTimeUseCodes_values_getToOneRelated": {
    input: { path: { "id": string; }; };
    output: Schemas["csv"];
  };
  "subscriptionOfferCodes_customCodes_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionOfferCodeCustomCodesLinkagesResponse"];
  };
  "subscriptionOfferCodes_customCodes_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionOfferCodeCustomCodes]"?: Array<("customCode" | "numberOfCodes" | "createdDate" | "expirationDate" | "active" | "offerCode")>; "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "limit"?: number; "include"?: Array<("offerCode")>; }; };
    output: Schemas["SubscriptionOfferCodeCustomCodesResponse"];
  };
  "subscriptionOfferCodes_oneTimeUseCodes_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionOfferCodeOneTimeUseCodesLinkagesResponse"];
  };
  "subscriptionOfferCodes_oneTimeUseCodes_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionOfferCodeOneTimeUseCodes]"?: Array<("numberOfCodes" | "createdDate" | "expirationDate" | "active" | "environment" | "offerCode" | "values")>; "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "limit"?: number; "include"?: Array<("offerCode")>; }; };
    output: Schemas["SubscriptionOfferCodeOneTimeUseCodesResponse"];
  };
  "subscriptionOfferCodes_prices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionOfferCodePricesLinkagesResponse"];
  };
  "subscriptionOfferCodes_prices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[subscriptionOfferCodePrices]"?: Array<("territory" | "subscriptionPricePoint")>; "fields[territories]"?: Array<("currency")>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "limit"?: number; "include"?: Array<("territory" | "subscriptionPricePoint")>; }; };
    output: Schemas["SubscriptionOfferCodePricesResponse"];
  };
  "subscriptionPlanAvailabilities_availableTerritories_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionPlanAvailabilityAvailableTerritoriesLinkagesResponse"];
  };
  "subscriptionPlanAvailabilities_availableTerritories_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionPlanAvailabilityAvailableTerritoriesLinkagesRequest"]; };
    output: void;
  };
  "subscriptionPlanAvailabilities_availableTerritories_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[territories]"?: Array<("currency")>; "limit"?: number; }; };
    output: Schemas["TerritoriesResponse"];
  };
  "subscriptionPricePoints_adjustedEqualizations_getToManyRelated": {
    input: { path: { "id": string; }; query: { "filter[territory]"?: Array<string>; "filter[subscription]"?: Array<string>; "filter[upfrontPricePointId]"?: Array<string>; "filter[planType]": Array<string>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territory")>; }; };
    output: Schemas["SubscriptionPricePointsResponse"];
  };
  "subscriptionPricePoints_equalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionPricePointEqualizationsLinkagesResponse"];
  };
  "subscriptionPricePoints_equalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "filter[subscription]"?: Array<string>; "filter[upfrontPricePointId]"?: Array<string>; "filter[planType]"?: Array<string>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territory")>; }; };
    output: Schemas["SubscriptionPricePointsResponse"];
  };
  "subscriptionPrices_additionalPriceTiers_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionPriceAdditionalPriceTiersLinkagesResponse"];
  };
  "subscriptionPrices_additionalPriceTiers_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[subscription]"?: Array<string>; "filter[territory]"?: Array<string>; "fields[subscriptionPriceTiers]"?: Array<("minQuantity" | "subscriptionPricePoint")>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "limit"?: number; "include"?: Array<("subscriptionPricePoint")>; }; };
    output: Schemas["SubscriptionPriceTiersResponse"];
  };
  "subscriptionPromotionalOffers_prices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionPromotionalOfferPricesLinkagesResponse"];
  };
  "subscriptionPromotionalOffers_prices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[subscriptionPromotionalOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "fields[territories]"?: Array<("currency")>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "limit"?: number; "include"?: Array<("territory" | "subscriptionPricePoint")>; }; };
    output: Schemas["SubscriptionPromotionalOfferPricesResponse"];
  };
  "subscriptionVersions_image_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["SubscriptionVersionImageLinkageResponse"];
  };
  "subscriptionVersions_image_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; }; };
    output: Schemas["SubscriptionImageV2Response"];
  };
  "subscriptionVersions_images_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionVersionImagesLinkagesResponse"];
  };
  "subscriptionVersions_images_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "limit"?: number; }; };
    output: Schemas["SubscriptionImagesV2Response"];
  };
  "subscriptionVersions_localizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionVersionLocalizationsLinkagesResponse"];
  };
  "subscriptionVersions_localizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "version")>; "fields[subscriptionVersions]"?: Array<("version" | "state" | "subscription" | "image" | "images" | "localizations")>; "limit"?: number; "include"?: Array<("version")>; }; };
    output: Schemas["SubscriptionLocalizationsV2Response"];
  };
  "subscriptions_appStoreReviewScreenshot_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["SubscriptionAppStoreReviewScreenshotLinkageResponse"];
  };
  "subscriptions_appStoreReviewScreenshot_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionAppStoreReviewScreenshots]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "imageAsset" | "assetToken" | "assetType" | "uploadOperations" | "assetDeliveryState" | "subscription")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("subscription")>; }; };
    output: Schemas["SubscriptionAppStoreReviewScreenshotResponse"];
  };
  "subscriptions_images_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionImagesLinkagesResponse"];
  };
  "subscriptions_images_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "sourceFileChecksum" | "assetToken" | "imageAsset" | "uploadOperations" | "state" | "subscription")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "limit"?: number; "include"?: Array<("subscription")>; }; };
    output: Schemas["SubscriptionImagesResponse"];
  };
  "subscriptions_introductoryOffers_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionIntroductoryOffersLinkagesResponse"];
  };
  "subscriptions_introductoryOffers_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionIntroductoryOffersLinkagesRequest"]; };
    output: void;
  };
  "subscriptions_introductoryOffers_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[subscriptionIntroductoryOffers]"?: Array<("startDate" | "endDate" | "duration" | "offerMode" | "numberOfPeriods" | "targetSubscriptionPlanType" | "subscription" | "territory" | "subscriptionPricePoint")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[territories]"?: Array<("currency")>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "limit"?: number; "include"?: Array<("subscription" | "territory" | "subscriptionPricePoint")>; }; };
    output: Schemas["SubscriptionIntroductoryOffersResponse"];
  };
  "subscriptions_offerCodes_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionOfferCodesLinkagesResponse"];
  };
  "subscriptions_offerCodes_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[subscriptionOfferCodes]"?: Array<("name" | "customerEligibilities" | "offerEligibility" | "duration" | "offerMode" | "numberOfPeriods" | "totalNumberOfCodes" | "productionCodeCount" | "sandboxCodeCount" | "active" | "autoRenewEnabled" | "targetSubscriptionPlanType" | "subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionOfferCodeOneTimeUseCodes]"?: Array<("numberOfCodes" | "createdDate" | "expirationDate" | "active" | "environment" | "offerCode" | "values")>; "fields[subscriptionOfferCodeCustomCodes]"?: Array<("customCode" | "numberOfCodes" | "createdDate" | "expirationDate" | "active" | "offerCode")>; "fields[subscriptionOfferCodePrices]"?: Array<("territory" | "subscriptionPricePoint")>; "limit"?: number; "include"?: Array<("subscription" | "oneTimeUseCodes" | "customCodes" | "prices")>; "limit[oneTimeUseCodes]"?: number; "limit[customCodes]"?: number; "limit[prices]"?: number; }; };
    output: Schemas["SubscriptionOfferCodesResponse"];
  };
  "subscriptions_planAvailabilities_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionPlanAvailabilitiesLinkagesResponse"];
  };
  "subscriptions_planAvailabilities_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionPlanAvailabilities]"?: Array<("availableInNewTerritories" | "planType" | "availableTerritories")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("availableTerritories")>; "limit[availableTerritories]"?: number; }; };
    output: Schemas["SubscriptionPlanAvailabilitiesResponse"];
  };
  "subscriptions_pricePoints_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionPricePointsLinkagesResponse"];
  };
  "subscriptions_pricePoints_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "filter[upfrontPricePointId]"?: Array<string>; "filter[planType]"?: Array<string>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "fields[territories]"?: Array<("currency")>; "limit"?: number; "include"?: Array<("territory")>; }; };
    output: Schemas["SubscriptionPricePointsResponse"];
  };
  "subscriptions_prices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionPricesLinkagesResponse"];
  };
  "subscriptions_prices_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionPricesLinkagesRequest"]; };
    output: void;
  };
  "subscriptions_prices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[planType]"?: Array<("MONTHLY" | "UPFRONT")>; "filter[subscriptionPricePoint]"?: Array<string>; "filter[territory]"?: Array<string>; "fields[subscriptionPrices]"?: Array<("startDate" | "preserved" | "planType" | "territory" | "subscriptionPricePoint" | "additionalPriceTiers")>; "fields[territories]"?: Array<("currency")>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "fields[subscriptionPriceTiers]"?: Array<("minQuantity" | "subscriptionPricePoint")>; "limit"?: number; "include"?: Array<("territory" | "subscriptionPricePoint" | "additionalPriceTiers")>; "limit[additionalPriceTiers]"?: number; }; };
    output: Schemas["SubscriptionPricesResponse"];
  };
  "subscriptions_promotedPurchase_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["SubscriptionPromotedPurchaseLinkageResponse"];
  };
  "subscriptions_promotedPurchase_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[promotedPurchases]"?: Array<("visibleForAllUsers" | "enabled" | "state" | "inAppPurchaseV2" | "subscription")>; "fields[inAppPurchases]"?: Array<("name" | "productId" | "inAppPurchaseType" | "state" | "reviewNote" | "familySharable" | "contentHosting" | "inAppPurchaseLocalizations" | "pricePoints" | "content" | "appStoreReviewScreenshot" | "promotedPurchase" | "iapPriceSchedule" | "inAppPurchaseAvailability" | "images" | "offerCodes" | "versions")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("inAppPurchaseV2" | "subscription")>; }; };
    output: Schemas["PromotedPurchaseResponse"];
  };
  "subscriptions_promotionalOffers_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionPromotionalOffersLinkagesResponse"];
  };
  "subscriptions_promotionalOffers_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[subscriptionPromotionalOffers]"?: Array<("duration" | "name" | "numberOfPeriods" | "offerCode" | "offerMode" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionPromotionalOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "limit"?: number; "include"?: Array<("subscription" | "prices")>; "limit[prices]"?: number; }; };
    output: Schemas["SubscriptionPromotionalOffersResponse"];
  };
  "subscriptions_retentionMessage_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["SubscriptionRetentionMessageLinkageResponse"];
  };
  "subscriptions_retentionMessage_updateToOneRelationship": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionRetentionMessageLinkageRequest"]; };
    output: void;
  };
  "subscriptions_retentionMessage_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[retentionMessages]"?: Array<("referenceName" | "versions" | "subscriptions")>; "fields[retentionMessageVersions]"?: Array<("state" | "retentionMessage" | "localizations" | "placement")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "include"?: Array<("versions" | "subscriptions")>; "limit[versions]"?: number; "limit[subscriptions]"?: number; }; };
    output: Schemas["RetentionMessageResponse"];
  };
  "subscriptions_retentionMessageOffers_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionRetentionMessageOffersLinkagesResponse"];
  };
  "subscriptions_retentionMessageOffers_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionRetentionMessageOffersLinkagesRequest"]; };
    output: void;
  };
  "subscriptions_retentionMessageOffers_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["SubscriptionRetentionMessageOffersLinkagesRequest"]; };
    output: void;
  };
  "subscriptions_retentionMessageOffers_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[retentionOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[retentionOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "limit"?: number; "include"?: Array<("subscription" | "prices")>; "limit[prices]"?: number; }; };
    output: Schemas["RetentionOffersResponse"];
  };
  "subscriptions_retentionOffers_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionRetentionOffersLinkagesResponse"];
  };
  "subscriptions_retentionOffers_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[retentionOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "targetSubscriptionPlanType" | "subscription" | "prices")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[retentionOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "limit"?: number; "include"?: Array<("subscription" | "prices")>; "limit[prices]"?: number; }; };
    output: Schemas["RetentionOffersResponse"];
  };
  "subscriptions_subscriptionAvailability_getToOneRelationship": {
    input: { path: { "id": string; }; };
    output: Schemas["SubscriptionSubscriptionAvailabilityLinkageResponse"];
  };
  "subscriptions_subscriptionAvailability_getToOneRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionAvailabilities]"?: Array<("availableInNewTerritories" | "availableTerritories")>; "fields[territories]"?: Array<("currency")>; "include"?: Array<("availableTerritories")>; "limit[availableTerritories]"?: number; }; };
    output: Schemas["SubscriptionAvailabilityResponse"];
  };
  "subscriptions_subscriptionLocalizations_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionSubscriptionLocalizationsLinkagesResponse"];
  };
  "subscriptions_subscriptionLocalizations_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "state" | "subscription")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "limit"?: number; "include"?: Array<("subscription")>; }; };
    output: Schemas["SubscriptionLocalizationsResponse"];
  };
  "subscriptions_versions_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionVersionsLinkagesResponse"];
  };
  "subscriptions_versions_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[state]"?: Array<("PREPARE_FOR_SUBMISSION" | "READY_FOR_REVIEW" | "WAITING_FOR_REVIEW" | "IN_REVIEW" | "ACCEPTED" | "APPROVED" | "REPLACED_WITH_NEW_VERSION" | "REJECTED" | "DEVELOPER_REJECTED")>; "fields[subscriptionVersions]"?: Array<("version" | "state" | "subscription" | "image" | "images" | "localizations")>; "fields[subscriptions]"?: Array<("name" | "productId" | "familySharable" | "state" | "subscriptionPeriod" | "reviewNote" | "groupLevel" | "multiSeatStatus" | "marketSettings" | "subscriptionLocalizations" | "appStoreReviewScreenshot" | "group" | "introductoryOffers" | "promotionalOffers" | "offerCodes" | "prices" | "pricePoints" | "promotedPurchase" | "subscriptionAvailability" | "winBackOffers" | "images" | "planAvailabilities" | "versions" | "retentionOffers" | "retentionMessage" | "retentionMessageOffers")>; "fields[subscriptionImages]"?: Array<("fileSize" | "fileName" | "assetToken" | "imageAsset" | "uploadOperations" | "assetDeliveryState")>; "fields[subscriptionLocalizations]"?: Array<("name" | "locale" | "description" | "version")>; "limit"?: number; "include"?: Array<("subscription" | "image" | "images" | "localizations")>; "limit[images]"?: number; "limit[localizations]"?: number; }; };
    output: Schemas["SubscriptionVersionsResponse"];
  };
  "subscriptions_winBackOffers_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["SubscriptionWinBackOffersLinkagesResponse"];
  };
  "subscriptions_winBackOffers_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[winBackOffers]"?: Array<("referenceName" | "offerId" | "duration" | "offerMode" | "periodCount" | "customerEligibilityPaidSubscriptionDurationInMonths" | "customerEligibilityTimeSinceLastSubscribedInMonths" | "customerEligibilityWaitBetweenOffersInMonths" | "startDate" | "endDate" | "priority" | "promotionIntent" | "targetSubscriptionPlanType" | "prices")>; "fields[winBackOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "limit"?: number; "include"?: Array<("prices")>; "limit[prices]"?: number; }; };
    output: Schemas["WinBackOffersResponse"];
  };
  "userInvitations_visibleApps_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["UserInvitationVisibleAppsLinkagesResponse"];
  };
  "userInvitations_visibleApps_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; }; };
    output: Schemas["AppsWithoutIncludesResponse"];
  };
  "users_visibleApps_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["UserVisibleAppsLinkagesResponse"];
  };
  "users_visibleApps_createToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["UserVisibleAppsLinkagesRequest"]; };
    output: void;
  };
  "users_visibleApps_replaceToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["UserVisibleAppsLinkagesRequest"]; };
    output: void;
  };
  "users_visibleApps_deleteToManyRelationship": {
    input: { path: { "id": string; }; body: Schemas["UserVisibleAppsLinkagesRequest"]; };
    output: void;
  };
  "users_visibleApps_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "fields[apps]"?: Array<("accessibilityUrl" | "name" | "bundleId" | "sku" | "primaryLocale" | "isOrEverWasMadeForKids" | "subscriptionStatusUrl" | "subscriptionStatusUrlVersion" | "subscriptionStatusUrlForSandbox" | "subscriptionStatusUrlVersionForSandbox" | "contentRightsDeclaration" | "streamlinedPurchasingEnabled" | "groupPurchaseInvitationMode" | "accessibilityDeclarations" | "appEncryptionDeclarations" | "appStoreIcon" | "ciProduct" | "betaTesters" | "betaGroups" | "appStoreVersions" | "appTags" | "preReleaseVersions" | "betaAppLocalizations" | "builds" | "betaLicenseAgreement" | "betaAppReviewDetail" | "appInfos" | "appClips" | "appPricePoints" | "endUserLicenseAgreement" | "appPriceSchedule" | "appAvailabilityV2" | "inAppPurchases" | "subscriptionGroups" | "retentionMessages" | "gameCenterEnabledVersions" | "performanceOverviews" | "perfPowerMetrics" | "appCustomProductPages" | "inAppPurchasesV2" | "promotedPurchases" | "appEvents" | "reviewSubmissions" | "subscriptionGracePeriod" | "customerReviews" | "customerReviewSummarizations" | "gameCenterDetail" | "appStoreVersionExperimentsV2" | "alternativeDistributionKey" | "analyticsReportRequests" | "marketplaceSearchDetail" | "buildUploads" | "backgroundAssets" | "assetLibrary" | "betaFeedbackScreenshotSubmissions" | "betaFeedbackCrashSubmissions" | "searchKeywords" | "webhooks" | "androidToIosAppMappingDetails")>; "limit"?: number; }; };
    output: Schemas["AppsWithoutIncludesResponse"];
  };
  "webhooks_deliveries_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["WebhookDeliveriesLinkagesResponse"];
  };
  "webhooks_deliveries_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[deliveryState]"?: Array<("SUCCEEDED" | "FAILED" | "PENDING")>; "filter[createdDateGreaterThanOrEqualTo]"?: Array<string>; "filter[createdDateLessThan]"?: Array<string>; "fields[webhookDeliveries]"?: Array<("createdDate" | "deliveryState" | "errorMessage" | "redelivery" | "sentDate" | "request" | "response" | "event")>; "fields[webhookEvents]"?: Array<("eventType" | "payload" | "ping" | "createdDate")>; "limit"?: number; "include"?: Array<("event")>; }; };
    output: Schemas["WebhookDeliveriesResponse"];
  };
  "winBackOffers_prices_getToManyRelationship": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["WinBackOfferPricesLinkagesResponse"];
  };
  "winBackOffers_prices_getToManyRelated": {
    input: { path: { "id": string; }; query?: { "filter[territory]"?: Array<string>; "fields[winBackOfferPrices]"?: Array<("territory" | "subscriptionPricePoint")>; "fields[territories]"?: Array<("currency")>; "fields[subscriptionPricePoints]"?: Array<("customerPrice" | "proceeds" | "proceedsYear2" | "territory" | "equalizations" | "adjustedEqualizations")>; "limit"?: number; "include"?: Array<("territory" | "subscriptionPricePoint")>; }; };
    output: Schemas["WinBackOfferPricesResponse"];
  };
  "apps_betaTesterUsages_getMetrics": {
    input: { path: { "id": string; }; query?: { "period"?: ("P7D" | "P30D" | "P90D" | "P365D"); "groupBy"?: Array<("betaTesters")>; "filter[betaTesters]"?: string; "limit"?: number; }; };
    output: Schemas["AppsBetaTesterUsagesV1MetricResponse"];
  };
  "betaGroups_betaTesterUsages_getMetrics": {
    input: { path: { "id": string; }; query?: { "period"?: ("P7D" | "P30D" | "P90D" | "P365D"); "groupBy"?: Array<("betaTesters")>; "filter[betaTesters]"?: string; "limit"?: number; }; };
    output: Schemas["AppsBetaTesterUsagesV1MetricResponse"];
  };
  "betaGroups_publicLinkUsages_getMetrics": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BetaPublicLinkUsagesV1MetricResponse"];
  };
  "betaTesters_betaTesterUsages_getMetrics": {
    input: { path: { "id": string; }; query: { "period"?: ("P7D" | "P30D" | "P90D" | "P365D"); "filter[apps]": string; "limit"?: number; }; };
    output: Schemas["BetaTesterUsagesV1MetricResponse"];
  };
  "builds_betaBuildUsages_getMetrics": {
    input: { path: { "id": string; }; query?: { "limit"?: number; }; };
    output: Schemas["BetaBuildUsagesV1MetricResponse"];
  };
  "gameCenterDetails_classicMatchmakingRequests_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "groupBy"?: Array<("result")>; "filter[result]"?: ("MATCHED" | "CANCELED" | "EXPIRED"); "sort"?: Array<("count" | "-count" | "averageSecondsInQueue" | "-averageSecondsInQueue" | "p50SecondsInQueue" | "-p50SecondsInQueue" | "p95SecondsInQueue" | "-p95SecondsInQueue")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingAppRequestsV1MetricResponse"];
  };
  "gameCenterDetails_ruleBasedMatchmakingRequests_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "groupBy"?: Array<("result")>; "filter[result]"?: ("MATCHED" | "CANCELED" | "EXPIRED"); "sort"?: Array<("count" | "-count" | "averageSecondsInQueue" | "-averageSecondsInQueue" | "p50SecondsInQueue" | "-p50SecondsInQueue" | "p95SecondsInQueue" | "-p95SecondsInQueue")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingAppRequestsV1MetricResponse"];
  };
  "gameCenterMatchmakingQueues_experimentMatchmakingQueueSizes_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "sort"?: Array<("count" | "-count" | "averageNumberOfRequests" | "-averageNumberOfRequests" | "p50NumberOfRequests" | "-p50NumberOfRequests" | "p95NumberOfRequests" | "-p95NumberOfRequests")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingQueueSizesV1MetricResponse"];
  };
  "gameCenterMatchmakingQueues_experimentMatchmakingRequests_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "groupBy"?: Array<("result" | "gameCenterDetail")>; "filter[result]"?: ("MATCHED" | "CANCELED" | "EXPIRED"); "filter[gameCenterDetail]"?: string; "sort"?: Array<("count" | "-count" | "averageSecondsInQueue" | "-averageSecondsInQueue" | "p50SecondsInQueue" | "-p50SecondsInQueue" | "p95SecondsInQueue" | "-p95SecondsInQueue")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingQueueRequestsV1MetricResponse"];
  };
  "gameCenterMatchmakingQueues_matchmakingQueueSizes_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "sort"?: Array<("count" | "-count" | "averageNumberOfRequests" | "-averageNumberOfRequests" | "p50NumberOfRequests" | "-p50NumberOfRequests" | "p95NumberOfRequests" | "-p95NumberOfRequests")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingQueueSizesV1MetricResponse"];
  };
  "gameCenterMatchmakingQueues_matchmakingRequests_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "groupBy"?: Array<("result" | "gameCenterDetail")>; "filter[result]"?: ("MATCHED" | "CANCELED" | "EXPIRED"); "filter[gameCenterDetail]"?: string; "sort"?: Array<("count" | "-count" | "averageSecondsInQueue" | "-averageSecondsInQueue" | "p50SecondsInQueue" | "-p50SecondsInQueue" | "p95SecondsInQueue" | "-p95SecondsInQueue")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingQueueRequestsV1MetricResponse"];
  };
  "gameCenterMatchmakingQueues_matchmakingSessions_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "sort"?: Array<("count" | "-count" | "averagePlayerCount" | "-averagePlayerCount" | "p50PlayerCount" | "-p50PlayerCount" | "p95PlayerCount" | "-p95PlayerCount")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingSessionsV1MetricResponse"];
  };
  "gameCenterMatchmakingRules_matchmakingBooleanRuleResults_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "groupBy"?: Array<("result" | "gameCenterMatchmakingQueue")>; "filter[result]"?: string; "filter[gameCenterMatchmakingQueue]"?: string; "sort"?: Array<("count" | "-count")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingBooleanRuleResultsV1MetricResponse"];
  };
  "gameCenterMatchmakingRules_matchmakingNumberRuleResults_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "groupBy"?: Array<("gameCenterMatchmakingQueue")>; "filter[gameCenterMatchmakingQueue]"?: string; "sort"?: Array<("count" | "-count" | "averageResult" | "-averageResult" | "p50Result" | "-p50Result" | "p95Result" | "-p95Result")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingNumberRuleResultsV1MetricResponse"];
  };
  "gameCenterMatchmakingRules_matchmakingRuleErrors_getMetrics": {
    input: { path: { "id": string; }; query: { "granularity": ("P1D" | "PT1H" | "PT15M"); "groupBy"?: Array<("gameCenterMatchmakingQueue")>; "filter[gameCenterMatchmakingQueue]"?: string; "sort"?: Array<("count" | "-count")>; "limit"?: number; }; };
    output: Schemas["GameCenterMatchmakingRuleErrorsV1MetricResponse"];
  };
}
