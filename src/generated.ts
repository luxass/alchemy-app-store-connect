// Generated from Apple API 4.6.1 by scripts/generate.mjs. Do not edit.

export interface AppProps {
  bundleId: string;
  primaryLocale?: string;
  accessibilityUrl?: string;
  subscriptionStatusUrl?: string;
  subscriptionStatusUrlForSandbox?: string;
}

export interface BundleIdProps {
  identifier: string;
  name: string;
  platform: "IOS" | "MAC_OS" | "UNIVERSAL";
}

export interface BundleIdCapabilityProps {
  bundleId: string;
  capabilityType: "ICLOUD" | "IN_APP_PURCHASE" | "GAME_CENTER" | "PUSH_NOTIFICATIONS" | "WALLET" | "INTER_APP_AUDIO" | "MAPS" | "ASSOCIATED_DOMAINS" | "PERSONAL_VPN" | "APP_GROUPS" | "HEALTHKIT" | "HOMEKIT" | "WIRELESS_ACCESSORY_CONFIGURATION" | "APPLE_PAY" | "DATA_PROTECTION" | "SIRIKIT" | "NETWORK_EXTENSIONS" | "MULTIPATH" | "HOT_SPOT" | "NFC_TAG_READING" | "CLASSKIT" | "AUTOFILL_CREDENTIAL_PROVIDER" | "ACCESS_WIFI_INFORMATION" | "NETWORK_CUSTOM_PROTOCOL" | "COREMEDIA_HLS_LOW_LATENCY" | "SYSTEM_EXTENSION_INSTALL" | "USER_MANAGEMENT" | "APPLE_ID_AUTH";
}

export interface BetaGroupProps {
  appId: string;
  name: string;
  isInternalGroup?: boolean;
  hasAccessToAllBuilds?: boolean;
  publicLinkEnabled?: boolean;
  publicLinkLimitEnabled?: boolean;
  publicLinkLimit?: number;
  feedbackEnabled?: boolean;
}

export interface AppInfoLocalizationProps {
  appInfoId: string;
  locale: string;
  name: string;
  subtitle?: string;
  privacyPolicyUrl?: string;
  privacyChoicesUrl?: string;
  privacyPolicyText?: string;
}

export interface AppStoreVersionProps {
  appId: string;
  platform: "IOS" | "MAC_OS" | "TV_OS" | "VISION_OS";
  versionString: string;
  copyright?: string;
  releaseType?: "MANUAL" | "AFTER_APPROVAL" | "SCHEDULED";
  earliestReleaseDate?: string;
}

export interface AppStoreVersionLocalizationProps {
  appStoreVersionId: string;
  locale: string;
  description?: string;
  keywords?: string;
  marketingUrl?: string;
  promotionalText?: string;
  supportUrl?: string;
  whatsNew?: string;
}

export interface SubscriptionGroupProps {
  appId: string;
  referenceName: string;
}

export interface SubscriptionProps {
  groupId: string;
  productId: string;
  name: string;
  subscriptionPeriod?: "ONE_WEEK" | "ONE_MONTH" | "TWO_MONTHS" | "THREE_MONTHS" | "SIX_MONTHS" | "ONE_YEAR";
  reviewNote?: string;
  groupLevel?: number;
}

export interface ResourceProps {
  App: AppProps;
  BundleId: BundleIdProps;
  BundleIdCapability: BundleIdCapabilityProps;
  BetaGroup: BetaGroupProps;
  AppInfoLocalization: AppInfoLocalizationProps;
  AppStoreVersion: AppStoreVersionProps;
  AppStoreVersionLocalization: AppStoreVersionLocalizationProps;
  SubscriptionGroup: SubscriptionGroupProps;
  Subscription: SubscriptionProps;
}

export const bindings = {
  "App": {
    "type": "apps",
    "fields": [
      "primaryLocale",
      "accessibilityUrl",
      "subscriptionStatusUrl",
      "subscriptionStatusUrlForSandbox"
    ],
    "required": [],
    "writable": [
      "primaryLocale",
      "accessibilityUrl",
      "subscriptionStatusUrl",
      "subscriptionStatusUrlForSandbox"
    ],
    "getById": true
  },
  "BundleId": {
    "type": "bundleIds",
    "fields": [
      "identifier",
      "name",
      "platform"
    ],
    "required": [
      "identifier",
      "name",
      "platform"
    ],
    "writable": [
      "name"
    ],
    "getById": true
  },
  "BundleIdCapability": {
    "type": "bundleIdCapabilities",
    "relationship": "bundleId",
    "parent": "bundleIds",
    "parentKey": "bundleId",
    "fields": [
      "capabilityType"
    ],
    "required": [
      "capabilityType"
    ],
    "writable": [],
    "getById": false
  },
  "BetaGroup": {
    "type": "betaGroups",
    "relationship": "app",
    "parent": "apps",
    "parentKey": "appId",
    "fields": [
      "name",
      "isInternalGroup",
      "hasAccessToAllBuilds",
      "publicLinkEnabled",
      "publicLinkLimitEnabled",
      "publicLinkLimit",
      "feedbackEnabled"
    ],
    "required": [
      "name"
    ],
    "writable": [
      "name",
      "publicLinkEnabled",
      "publicLinkLimitEnabled",
      "publicLinkLimit",
      "feedbackEnabled"
    ],
    "getById": true
  },
  "AppInfoLocalization": {
    "type": "appInfoLocalizations",
    "relationship": "appInfo",
    "parent": "appInfos",
    "parentKey": "appInfoId",
    "fields": [
      "locale",
      "name",
      "subtitle",
      "privacyPolicyUrl",
      "privacyChoicesUrl",
      "privacyPolicyText"
    ],
    "required": [
      "name",
      "locale"
    ],
    "writable": [
      "name",
      "subtitle",
      "privacyPolicyUrl",
      "privacyChoicesUrl",
      "privacyPolicyText"
    ],
    "getById": true
  },
  "AppStoreVersion": {
    "type": "appStoreVersions",
    "relationship": "app",
    "parent": "apps",
    "parentKey": "appId",
    "fields": [
      "platform",
      "versionString",
      "copyright",
      "releaseType",
      "earliestReleaseDate"
    ],
    "required": [
      "versionString",
      "platform"
    ],
    "writable": [
      "copyright",
      "releaseType",
      "earliestReleaseDate"
    ],
    "getById": true
  },
  "AppStoreVersionLocalization": {
    "type": "appStoreVersionLocalizations",
    "relationship": "appStoreVersion",
    "parent": "appStoreVersions",
    "parentKey": "appStoreVersionId",
    "fields": [
      "locale",
      "description",
      "keywords",
      "marketingUrl",
      "promotionalText",
      "supportUrl",
      "whatsNew"
    ],
    "required": [
      "locale"
    ],
    "writable": [
      "description",
      "keywords",
      "marketingUrl",
      "promotionalText",
      "supportUrl",
      "whatsNew"
    ],
    "getById": true
  },
  "SubscriptionGroup": {
    "type": "subscriptionGroups",
    "relationship": "app",
    "parent": "apps",
    "parentKey": "appId",
    "fields": [
      "referenceName"
    ],
    "required": [
      "referenceName"
    ],
    "writable": [
      "referenceName"
    ],
    "getById": true
  },
  "Subscription": {
    "type": "subscriptions",
    "relationship": "group",
    "parent": "subscriptionGroups",
    "parentKey": "groupId",
    "fields": [
      "productId",
      "name",
      "subscriptionPeriod",
      "reviewNote",
      "groupLevel"
    ],
    "required": [
      "productId",
      "name"
    ],
    "writable": [
      "name",
      "subscriptionPeriod",
      "reviewNote",
      "groupLevel"
    ],
    "getById": true
  }
} as const;
