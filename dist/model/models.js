"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoidAuth = exports.OAuth = exports.ApiKeyAuth = exports.HttpBearerAuth = exports.HttpBasicAuth = exports.ObjectSerializer = void 0;
__exportStar(require("./a2PApplicationSubmission"), exports);
__exportStar(require("./a2PBillingConsent"), exports);
__exportStar(require("./a2PGovernmentSubmission"), exports);
__exportStar(require("./a2PNonProfitSubmission"), exports);
__exportStar(require("./a2PPublicSubmission"), exports);
__exportStar(require("./a2PSoleProprietorSubmission"), exports);
__exportStar(require("./a2PStandardSubmission"), exports);
__exportStar(require("./advertisementCredit"), exports);
__exportStar(require("./advertisementCreditBroadcast"), exports);
__exportStar(require("./advertisementCreditScan"), exports);
__exportStar(require("./amenity"), exports);
__exportStar(require("./amenityAccess"), exports);
__exportStar(require("./amenityActionType"), exports);
__exportStar(require("./amenityBadge"), exports);
__exportStar(require("./amenityHours"), exports);
__exportStar(require("./amenityId"), exports);
__exportStar(require("./amenityOpenNow"), exports);
__exportStar(require("./announcement"), exports);
__exportStar(require("./applicableTerminals"), exports);
__exportStar(require("./assistant"), exports);
__exportStar(require("./authError"), exports);
__exportStar(require("./availablePhoneNumbersRequest"), exports);
__exportStar(require("./browserDetails"), exports);
__exportStar(require("./businessClassification"), exports);
__exportStar(require("./businessClassificationGovernment"), exports);
__exportStar(require("./businessClassificationNonProfit"), exports);
__exportStar(require("./businessClassificationPrivate"), exports);
__exportStar(require("./businessClassificationPublic"), exports);
__exportStar(require("./businessIndustry"), exports);
__exportStar(require("./businessIndustryGOVERNMENT"), exports);
__exportStar(require("./businessIndustryNOTFORPROFIT"), exports);
__exportStar(require("./businessRegionsOfOperation"), exports);
__exportStar(require("./businessRegistrationIdentifier"), exports);
__exportStar(require("./businessStockExchanges"), exports);
__exportStar(require("./businessType"), exports);
__exportStar(require("./businessTypeNonProfit"), exports);
__exportStar(require("./businessTypeSoleProprietorship"), exports);
__exportStar(require("./cSPViolationSummaryRow"), exports);
__exportStar(require("./chatCompletionAudio"), exports);
__exportStar(require("./chatCompletionMessage"), exports);
__exportStar(require("./chatCompletionMessageAudio"), exports);
__exportStar(require("./chatCompletionMessageFunctionCall"), exports);
__exportStar(require("./chatCompletionMessageToolCall"), exports);
__exportStar(require("./chatCompletionMessageToolCallFunction"), exports);
__exportStar(require("./claimTicketRequest"), exports);
__exportStar(require("./contentStatus"), exports);
__exportStar(require("./createFile200Response"), exports);
__exportStar(require("./createRunOnThreadRequest"), exports);
__exportStar(require("./createStaticVoucherCampaign"), exports);
__exportStar(require("./createStaticVoucherCampaignWithVoucherWithCSV"), exports);
__exportStar(require("./dining"), exports);
__exportStar(require("./diningDressCode"), exports);
__exportStar(require("./document"), exports);
__exportStar(require("./duplicateRowFound"), exports);
__exportStar(require("./dynamicVoucher"), exports);
__exportStar(require("./dynamicVoucherBroadcast"), exports);
__exportStar(require("./dynamicVoucherBroadcastListType"), exports);
__exportStar(require("./dynamicVoucherTemporalDecreaseFrequencyType"), exports);
__exportStar(require("./emailSubscriber"), exports);
__exportStar(require("./employee"), exports);
__exportStar(require("./employeeAPIKey"), exports);
__exportStar(require("./employeeActivityLog"), exports);
__exportStar(require("./employeeAlert"), exports);
__exportStar(require("./employeeChromeTheme"), exports);
__exportStar(require("./employeeScheduleStartDay"), exports);
__exportStar(require("./employeeScheduleStartHour"), exports);
__exportStar(require("./employeeScheduleStartMeridiem"), exports);
__exportStar(require("./employeeScheduleStartMinute"), exports);
__exportStar(require("./entityTooLarge"), exports);
__exportStar(require("./exportDataFile"), exports);
__exportStar(require("./falsumError"), exports);
__exportStar(require("./falsumField"), exports);
__exportStar(require("./feature"), exports);
__exportStar(require("./fetchAdvertisementCreditScansFromListRequest"), exports);
__exportStar(require("./fetchAllCountries200ResponseInner"), exports);
__exportStar(require("./fetchAllLedgerTransactions200Response"), exports);
__exportStar(require("./fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner"), exports);
__exportStar(require("./fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType"), exports);
__exportStar(require("./fetchCustomerTicketsWithTokenRequest"), exports);
__exportStar(require("./fetchImportedListRecipientsByPage200Response"), exports);
__exportStar(require("./fetchInboundSMSByPage200Response"), exports);
__exportStar(require("./fetchIndustry200Response"), exports);
__exportStar(require("./fetchIndustry200ResponseAnyOf"), exports);
__exportStar(require("./fetchIndustry200ResponseAnyOf1"), exports);
__exportStar(require("./fetchMembersCount200Response"), exports);
__exportStar(require("./fetchMerchantURLRequestsPaged200Response"), exports);
__exportStar(require("./fetchOptInListSubscribersByPage200Response"), exports);
__exportStar(require("./fetchOutboundSMSByPage200Response"), exports);
__exportStar(require("./fetchPerformanceTicketsPage200Response"), exports);
__exportStar(require("./fetchStaticVouchersPage200Response"), exports);
__exportStar(require("./forbiddenRequest"), exports);
__exportStar(require("./foreignKeyDoesNotExist"), exports);
__exportStar(require("./gaming"), exports);
__exportStar(require("./gamingAgeLimit"), exports);
__exportStar(require("./helpDeskRequest"), exports);
__exportStar(require("./imageGrid"), exports);
__exportStar(require("./importTicketsFromFile409Response"), exports);
__exportStar(require("./importTicketsRequest"), exports);
__exportStar(require("./importedList"), exports);
__exportStar(require("./importedListRecipient"), exports);
__exportStar(require("./inboundSMS"), exports);
__exportStar(require("./internalServerError500"), exports);
__exportStar(require("./jobPosition"), exports);
__exportStar(require("./ledgerEntry"), exports);
__exportStar(require("./ledgerEntryParentObjectID"), exports);
__exportStar(require("./ledgerEntryTransactionType"), exports);
__exportStar(require("./linkBook"), exports);
__exportStar(require("./linkBookSection"), exports);
__exportStar(require("./loginStatus200Response"), exports);
__exportStar(require("./lounge"), exports);
__exportStar(require("./mSAnalyticsMemberCountPartitionedByDate"), exports);
__exportStar(require("./mSAnalyticsMemberPointsRedeemedPartitionedByDate"), exports);
__exportStar(require("./mSAnalyticsMemberPointsRefundedPartitionedByDate"), exports);
__exportStar(require("./mSAnalyticsMembershipTierAmountRedeemedPartitionedByDate"), exports);
__exportStar(require("./mSAnalyticsMembershipTierAmountRefundedPartitionedByDate"), exports);
__exportStar(require("./mSMemberHistory"), exports);
__exportStar(require("./mSMemberHistoryPagination"), exports);
__exportStar(require("./mSMemberRedemption"), exports);
__exportStar(require("./mSMemberRedemptionPagination"), exports);
__exportStar(require("./mSMemberRedemptionRegisterID"), exports);
__exportStar(require("./mSMemberRedemptionTransactionType"), exports);
__exportStar(require("./mSMembershipTierHistory"), exports);
__exportStar(require("./mSMembershipTierHistoryPagination"), exports);
__exportStar(require("./mSMembershipTierRedemption"), exports);
__exportStar(require("./mSMembershipTierRedemptionPagination"), exports);
__exportStar(require("./mSMerchantCreditHistory"), exports);
__exportStar(require("./mSMerchantCreditHistoryPagination"), exports);
__exportStar(require("./mSMerchantCreditRedemption"), exports);
__exportStar(require("./mSMerchantCreditRedemptionPagination"), exports);
__exportStar(require("./mediaFile"), exports);
__exportStar(require("./member"), exports);
__exportStar(require("./memberSearch"), exports);
__exportStar(require("./memberSearchSearchKey"), exports);
__exportStar(require("./memberSearchSortKey"), exports);
__exportStar(require("./merchant"), exports);
__exportStar(require("./merchantCreditSearch"), exports);
__exportStar(require("./merchantNotInitialized"), exports);
__exportStar(require("./merchantTermsDocumentType"), exports);
__exportStar(require("./merchantURL"), exports);
__exportStar(require("./message"), exports);
__exportStar(require("./moduleError"), exports);
__exportStar(require("./newsArticle"), exports);
__exportStar(require("./notFound"), exports);
__exportStar(require("./oAIAssistantUpdateParams"), exports);
__exportStar(require("./oAIAssistantUpdateParamsCreateParams"), exports);
__exportStar(require("./optInList"), exports);
__exportStar(require("./optInListSource"), exports);
__exportStar(require("./optInListSubscriber"), exports);
__exportStar(require("./optInListSubscriberOptInSourceID"), exports);
__exportStar(require("./order"), exports);
__exportStar(require("./orderStatus"), exports);
__exportStar(require("./outboundSMS"), exports);
__exportStar(require("./outboundSMSPaymentObjectBroadcastID"), exports);
__exportStar(require("./outboundSMSStatus"), exports);
__exportStar(require("./paginatedWTMembers"), exports);
__exportStar(require("./paginatedWTMerchantCredits"), exports);
__exportStar(require("./paginationRequestWithIDAndWithoutSortOptions"), exports);
__exportStar(require("./paginationRequestWithSortOptions"), exports);
__exportStar(require("./paginationRequestWithSortOptionsSortOrder"), exports);
__exportStar(require("./paymentDesign"), exports);
__exportStar(require("./performance"), exports);
__exportStar(require("./phoneNumber"), exports);
__exportStar(require("./phoneNumberCapabilities"), exports);
__exportStar(require("./pickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile"), exports);
__exportStar(require("./pickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition"), exports);
__exportStar(require("./pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive"), exports);
__exportStar(require("./pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID"), exports);
__exportStar(require("./pickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID"), exports);
__exportStar(require("./pickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId"), exports);
__exportStar(require("./pickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier"), exports);
__exportStar(require("./pickMSMemberExcludeKeyofMSMemberMemberIdentifier"), exports);
__exportStar(require("./pickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier"), exports);
__exportStar(require("./pickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier"), exports);
__exportStar(require("./pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey"), exports);
__exportStar(require("./pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder"), exports);
__exportStar(require("./pickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded"), exports);
__exportStar(require("./pickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID"), exports);
__exportStar(require("./pickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId"), exports);
__exportStar(require("./pickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId"), exports);
__exportStar(require("./pickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs"), exports);
__exportStar(require("./pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount"), exports);
__exportStar(require("./pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID"), exports);
__exportStar(require("./pickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId"), exports);
__exportStar(require("./pickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId"), exports);
__exportStar(require("./pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone"), exports);
__exportStar(require("./pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID"), exports);
__exportStar(require("./pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus"), exports);
__exportStar(require("./pickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID"), exports);
__exportStar(require("./pickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt"), exports);
__exportStar(require("./pickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId"), exports);
__exportStar(require("./pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate"), exports);
__exportStar(require("./pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType"), exports);
__exportStar(require("./pickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType"), exports);
__exportStar(require("./pickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym"), exports);
__exportStar(require("./pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId"), exports);
__exportStar(require("./pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType"), exports);
__exportStar(require("./pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt"), exports);
__exportStar(require("./pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID"), exports);
__exportStar(require("./pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType"), exports);
__exportStar(require("./pickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId"), exports);
__exportStar(require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail"), exports);
__exportStar(require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay"), exports);
__exportStar(require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour"), exports);
__exportStar(require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem"), exports);
__exportStar(require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute"), exports);
__exportStar(require("./pickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber"), exports);
__exportStar(require("./pickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID"), exports);
__exportStar(require("./pickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId"), exports);
__exportStar(require("./pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID"), exports);
__exportStar(require("./pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus"), exports);
__exportStar(require("./pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix"), exports);
__exportStar(require("./pickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId"), exports);
__exportStar(require("./pickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime"), exports);
__exportStar(require("./pickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID"), exports);
__exportStar(require("./plan"), exports);
__exportStar(require("./portalPage"), exports);
__exportStar(require("./presignedPost"), exports);
__exportStar(require("./presignedPostFields"), exports);
__exportStar(require("./product"), exports);
__exportStar(require("./productKey"), exports);
__exportStar(require("./productTaxBehavior"), exports);
__exportStar(require("./productUpdateEntry"), exports);
__exportStar(require("./productUpdateIngestAck"), exports);
__exportStar(require("./productUpdateIngestBody"), exports);
__exportStar(require("./productUpdateType"), exports);
__exportStar(require("./profileStatuses"), exports);
__exportStar(require("./promoCode"), exports);
__exportStar(require("./qRCodeDesign"), exports);
__exportStar(require("./reachPerformanceStats"), exports);
__exportStar(require("./request"), exports);
__exportStar(require("./response"), exports);
__exportStar(require("./role"), exports);
__exportStar(require("./roleAuditLog"), exports);
__exportStar(require("./roomRate"), exports);
__exportStar(require("./roomRateRoomSizeUnit"), exports);
__exportStar(require("./sSImportedListRecipientCreateParams"), exports);
__exportStar(require("./sSOptInSource"), exports);
__exportStar(require("./sSOutboundStatuses"), exports);
__exportStar(require("./saveMerchantCreditPaymentDesignRequest"), exports);
__exportStar(require("./saveTicketSettingsRequest"), exports);
__exportStar(require("./seatCount"), exports);
__exportStar(require("./service"), exports);
__exportStar(require("./setDefaultPaymentMethodRequest"), exports);
__exportStar(require("./simpleSMSBroadcast"), exports);
__exportStar(require("./smsSubscriber"), exports);
__exportStar(require("./sortDirection"), exports);
__exportStar(require("./staticVoucher"), exports);
__exportStar(require("./staticVoucherCampaign"), exports);
__exportStar(require("./staticVoucherCampaignBroadcast"), exports);
__exportStar(require("./staticVoucherCampaignBroadcastBroadcastStatus"), exports);
__exportStar(require("./staticVoucherCampaignBroadcastPaymentObjectPrefix"), exports);
__exportStar(require("./staticVoucherCampaignUpdate"), exports);
__exportStar(require("./staticVoucherCampaignValueType"), exports);
__exportStar(require("./staticVoucherId"), exports);
__exportStar(require("./status"), exports);
__exportStar(require("./subscriptionFeature"), exports);
__exportStar(require("./subscriptionPlan"), exports);
__exportStar(require("./subscriptionPlanAnnual"), exports);
__exportStar(require("./subscriptionProduct"), exports);
__exportStar(require("./subscriptionProductValueBasis"), exports);
__exportStar(require("./tcpa"), exports);
__exportStar(require("./thread"), exports);
__exportStar(require("./ticket"), exports);
__exportStar(require("./ticketSortKeys"), exports);
__exportStar(require("./trafficClass"), exports);
__exportStar(require("./trustBundleStatuses"), exports);
__exportStar(require("./updateChromeThemePreferenceRequest"), exports);
__exportStar(require("./updateChromeThemePreferenceRequestChromeTheme"), exports);
__exportStar(require("./updateEmailNotificationPreferenceRequest"), exports);
__exportStar(require("./updatePageTipsPreferenceRequest"), exports);
__exportStar(require("./updateStaticVoucherCampaignWithVoucher"), exports);
__exportStar(require("./vSCampaignGeneratedMessage"), exports);
__exportStar(require("./vSCampaignGeneratedMessagePagination"), exports);
__exportStar(require("./vSDynamicVoucherStatus"), exports);
__exportStar(require("./vectorStore"), exports);
__exportStar(require("./video"), exports);
__exportStar(require("./videoProvider"), exports);
__exportStar(require("./virtualBusinessCard"), exports);
__exportStar(require("./wTA2PApplicationUpdateParams"), exports);
__exportStar(require("./wTAdvertisementCredit"), exports);
__exportStar(require("./wTAdvertisementCreditCreateParams"), exports);
__exportStar(require("./wTAdvertisementCreditScan"), exports);
__exportStar(require("./wTAdvertisementCreditUpdateParams"), exports);
__exportStar(require("./wTAgeRestriction"), exports);
__exportStar(require("./wTAmenityAccess"), exports);
__exportStar(require("./wTAmenityCreateParams"), exports);
__exportStar(require("./wTAmenityUpdateParams"), exports);
__exportStar(require("./wTAndroidKeystoreResponse"), exports);
__exportStar(require("./wTApplePassStyle"), exports);
__exportStar(require("./wTAuthenticationCheckSessionTokenStatusResponse"), exports);
__exportStar(require("./wTAuthenticationForgotPassword"), exports);
__exportStar(require("./wTAuthenticationLoginRequest"), exports);
__exportStar(require("./wTAuthenticationLoginResponse"), exports);
__exportStar(require("./wTAuthenticationLoginSecondFactorRequest"), exports);
__exportStar(require("./wTAuthenticationRegister"), exports);
__exportStar(require("./wTAuthenticationRequestResetPassword"), exports);
__exportStar(require("./wTAuthenticationResendVerification"), exports);
__exportStar(require("./wTAuthenticationResetPassword"), exports);
__exportStar(require("./wTAuthenticationSSOLoginForDiscourse"), exports);
__exportStar(require("./wTAuthenticationVerifyEmail"), exports);
__exportStar(require("./wTAutoResponder"), exports);
__exportStar(require("./wTAutoResponderCreateParams"), exports);
__exportStar(require("./wTAutoResponderHit"), exports);
__exportStar(require("./wTAutoResponderHitOutcome"), exports);
__exportStar(require("./wTAutoResponderUpdateParams"), exports);
__exportStar(require("./wTBillingChangePlan"), exports);
__exportStar(require("./wTBillingChangePlanBillingCadence"), exports);
__exportStar(require("./wTBillingKeepPlanResponse"), exports);
__exportStar(require("./wTBillingSavePaymentMethod"), exports);
__exportStar(require("./wTBillingSetIndustry"), exports);
__exportStar(require("./wTBillingVerifyPaymentMethodResponse"), exports);
__exportStar(require("./wTBillingVerifyPaymentMethodResponseBillingCadence"), exports);
__exportStar(require("./wTBrandingFooterLink"), exports);
__exportStar(require("./wTCartLineInput"), exports);
__exportStar(require("./wTCartLineOption"), exports);
__exportStar(require("./wTCartLineProblem"), exports);
__exportStar(require("./wTCartLineQuote"), exports);
__exportStar(require("./wTCartPriceRequest"), exports);
__exportStar(require("./wTCartQuote"), exports);
__exportStar(require("./wTCertificateDealCreateRequest"), exports);
__exportStar(require("./wTCertificateDealCreateRequestEntitlementType"), exports);
__exportStar(require("./wTCertificateEntitlementSnapshot"), exports);
__exportStar(require("./wTCertificatePurchaseRequest"), exports);
__exportStar(require("./wTConnectAccountStatus"), exports);
__exportStar(require("./wTConnectMoney"), exports);
__exportStar(require("./wTConnectOnboardingLinkRequest"), exports);
__exportStar(require("./wTConnectOnboardingLinkResponse"), exports);
__exportStar(require("./wTConnectOnboardingStatus"), exports);
__exportStar(require("./wTConnectPaymentsSummary"), exports);
__exportStar(require("./wTConnectPaymentsSummaryBalance"), exports);
__exportStar(require("./wTConnectRequirements"), exports);
__exportStar(require("./wTCountResult"), exports);
__exportStar(require("./wTCurrentMerchantTermsVersion"), exports);
__exportStar(require("./wTCustomDomain"), exports);
__exportStar(require("./wTCustomDomainAdoption"), exports);
__exportStar(require("./wTCustomDomainError"), exports);
__exportStar(require("./wTCustomDomainRequest"), exports);
__exportStar(require("./wTCustomDomainState"), exports);
__exportStar(require("./wTCustomDomainTXT"), exports);
__exportStar(require("./wTCustomerSearchByMemberID"), exports);
__exportStar(require("./wTCustomerSearchByPhoneNumber"), exports);
__exportStar(require("./wTDiningCreateParams"), exports);
__exportStar(require("./wTDiningUpdateParams"), exports);
__exportStar(require("./wTDisclosureBasis"), exports);
__exportStar(require("./wTDressCode"), exports);
__exportStar(require("./wTDynamicVoucher"), exports);
__exportStar(require("./wTDynamicVoucherCreateParams"), exports);
__exportStar(require("./wTDynamicVoucherRedemption"), exports);
__exportStar(require("./wTDynamicVoucherRedemptionTransactionType"), exports);
__exportStar(require("./wTDynamicVoucherSummary"), exports);
__exportStar(require("./wTDynamicVoucherSummaryStatus"), exports);
__exportStar(require("./wTDynamicVoucherUpdateParams"), exports);
__exportStar(require("./wTEarlyOptIn"), exports);
__exportStar(require("./wTEarlyOptInCount"), exports);
__exportStar(require("./wTEarlyOptInImportRequest"), exports);
__exportStar(require("./wTEarlyOptInImportResult"), exports);
__exportStar(require("./wTEarlyOptInPage"), exports);
__exportStar(require("./wTEarlyOptInSkipCount"), exports);
__exportStar(require("./wTEarlyOptInTier"), exports);
__exportStar(require("./wTEmailSubscriberCreateParams"), exports);
__exportStar(require("./wTEmailSubscriberCreateParamsWalletUI"), exports);
__exportStar(require("./wTEmailSubscriberUpdateParams"), exports);
__exportStar(require("./wTEmployee"), exports);
__exportStar(require("./wTEmployeeAPIKey"), exports);
__exportStar(require("./wTEmployeeAPIKeyCreateParams"), exports);
__exportStar(require("./wTEmployeeAPIKeyUpdateParams"), exports);
__exportStar(require("./wTEmployeeAlertServiceCreate"), exports);
__exportStar(require("./wTEmployeeAlertStatus"), exports);
__exportStar(require("./wTEmployeeCreate"), exports);
__exportStar(require("./wTEmployeeCreateDocument"), exports);
__exportStar(require("./wTEmployeeCreateMediaFile"), exports);
__exportStar(require("./wTEmployeeFileCreate"), exports);
__exportStar(require("./wTEmployeeImportRecords"), exports);
__exportStar(require("./wTEmployeeNotification"), exports);
__exportStar(require("./wTEmployeeNotificationType"), exports);
__exportStar(require("./wTEmployeePeerRoles"), exports);
__exportStar(require("./wTEmployeeS3FilePresign"), exports);
__exportStar(require("./wTEmployeeS3FilePresignContext"), exports);
__exportStar(require("./wTEmployeeScheduleSMSCampaignBroadcast"), exports);
__exportStar(require("./wTEmployeeScheduleSimpleSMS"), exports);
__exportStar(require("./wTEmployeeScheduleSimpleSMSListType"), exports);
__exportStar(require("./wTEmployeeScheduleSimpleSMSToRecipient"), exports);
__exportStar(require("./wTEmployeeSendHelpDeskResponse"), exports);
__exportStar(require("./wTEmployeeUpdate"), exports);
__exportStar(require("./wTEmployeeUpdateRecords"), exports);
__exportStar(require("./wTFetchWalletPaymentObjectsWithToken"), exports);
__exportStar(require("./wTFinancingSoftPullRequest"), exports);
__exportStar(require("./wTFinancingSoftPullResponse"), exports);
__exportStar(require("./wTFulfillmentMode"), exports);
__exportStar(require("./wTGamingCreateParams"), exports);
__exportStar(require("./wTGamingUpdateParams"), exports);
__exportStar(require("./wTGiftCardPurchaseRequest"), exports);
__exportStar(require("./wTGiftClaimRequest"), exports);
__exportStar(require("./wTGooglePassStyle"), exports);
__exportStar(require("./wTGuestAmountBreakdown"), exports);
__exportStar(require("./wTGuestAvailableCredit"), exports);
__exportStar(require("./wTGuestAvailableCreditRequest"), exports);
__exportStar(require("./wTGuestCreatePaymentIntentRequest"), exports);
__exportStar(require("./wTGuestCreatePaymentIntentResponse"), exports);
__exportStar(require("./wTGuestDonationRequest"), exports);
__exportStar(require("./wTGuestDonationRequestType"), exports);
__exportStar(require("./wTGuestOrderReceipt"), exports);
__exportStar(require("./wTGuestReleaseCheckout"), exports);
__exportStar(require("./wTGuestReleaseCheckoutRequest"), exports);
__exportStar(require("./wTHours"), exports);
__exportStar(require("./wTHoursSpecialDate"), exports);
__exportStar(require("./wTHoursWindow"), exports);
__exportStar(require("./wTImageGridCreateParams"), exports);
__exportStar(require("./wTImageGridUpdateParams"), exports);
__exportStar(require("./wTImportConsentBasis"), exports);
__exportStar(require("./wTImportedList"), exports);
__exportStar(require("./wTImportedListRecipientFromMembershipTierImport"), exports);
__exportStar(require("./wTImportedListRecipientFromMembershipTierImportTierID"), exports);
__exportStar(require("./wTImportedListRecipientImport"), exports);
__exportStar(require("./wTInfoGenesisLookupRequestErrors"), exports);
__exportStar(require("./wTInfoGenesisRecordFilterParameters"), exports);
__exportStar(require("./wTInfoGenesisRoutingIDs"), exports);
__exportStar(require("./wTInfoGenesisUniquePostingIDs"), exports);
__exportStar(require("./wTItemActionType"), exports);
__exportStar(require("./wTItemBadge"), exports);
__exportStar(require("./wTItemPhoto"), exports);
__exportStar(require("./wTLeadFiConsumerProfile"), exports);
__exportStar(require("./wTLeadFiConsumerProfileAddress"), exports);
__exportStar(require("./wTLeadFiConsumerProfileAssets"), exports);
__exportStar(require("./wTLeadFiConsumerProfileIncome"), exports);
__exportStar(require("./wTLeadFiCreditOffer"), exports);
__exportStar(require("./wTLeadFiInquiryResult"), exports);
__exportStar(require("./wTLocalInstance"), exports);
__exportStar(require("./wTLoungeCreateParams"), exports);
__exportStar(require("./wTLoungeUpdateParams"), exports);
__exportStar(require("./wTMediaFile"), exports);
__exportStar(require("./wTMediaFileStatus"), exports);
__exportStar(require("./wTMediaProcessedReport"), exports);
__exportStar(require("./wTMediaProcessedReportStatus"), exports);
__exportStar(require("./wTMediaUploadRequest"), exports);
__exportStar(require("./wTMediaUploadTicket"), exports);
__exportStar(require("./wTMember"), exports);
__exportStar(require("./wTMemberCreationParams"), exports);
__exportStar(require("./wTMemberUpdateAppliedReport"), exports);
__exportStar(require("./wTMemberUpdateAppliedReportStatus"), exports);
__exportStar(require("./wTMemberUpdateJob"), exports);
__exportStar(require("./wTMemberUpdateJobRequest"), exports);
__exportStar(require("./wTMemberUpdateJobStatus"), exports);
__exportStar(require("./wTMemberUpdateParams"), exports);
__exportStar(require("./wTMemberUpdatePreviewReport"), exports);
__exportStar(require("./wTMemberUpdateRevertRefusal"), exports);
__exportStar(require("./wTMemberUpdateRevertRefusalReason"), exports);
__exportStar(require("./wTMemberUpdateRevertResult"), exports);
__exportStar(require("./wTMembershipTier"), exports);
__exportStar(require("./wTMembershipTierCreationParams"), exports);
__exportStar(require("./wTMembershipTierId"), exports);
__exportStar(require("./wTMembershipTierUpdateParams"), exports);
__exportStar(require("./wTMembershipTierWithMemberCount"), exports);
__exportStar(require("./wTMenu"), exports);
__exportStar(require("./wTMenuCategory"), exports);
__exportStar(require("./wTMenuCreateParams"), exports);
__exportStar(require("./wTMenuDietaryTag"), exports);
__exportStar(require("./wTMenuItem"), exports);
__exportStar(require("./wTMenuItemCreateParams"), exports);
__exportStar(require("./wTMenuItemUpdateParams"), exports);
__exportStar(require("./wTMenuOption"), exports);
__exportStar(require("./wTMenuOptionGroup"), exports);
__exportStar(require("./wTMenuOptionGroupCreateParams"), exports);
__exportStar(require("./wTMenuOptionGroupUpdateParams"), exports);
__exportStar(require("./wTMenuScheduleWindow"), exports);
__exportStar(require("./wTMenuTaxCategory"), exports);
__exportStar(require("./wTMenuUpdateParams"), exports);
__exportStar(require("./wTMenuVenue"), exports);
__exportStar(require("./wTMenuVenueType"), exports);
__exportStar(require("./wTMerchantCredit"), exports);
__exportStar(require("./wTMerchantCreditCreationParams"), exports);
__exportStar(require("./wTMerchantURLCreate"), exports);
__exportStar(require("./wTMerchantURLPathRequest"), exports);
__exportStar(require("./wTMerchantURLUpdate"), exports);
__exportStar(require("./wTMerchantUpdate"), exports);
__exportStar(require("./wTMerchantUpdatePOSIntegration"), exports);
__exportStar(require("./wTMerchantUpdatePointsOfContact"), exports);
__exportStar(require("./wTMessageInstance"), exports);
__exportStar(require("./wTMessageType"), exports);
__exportStar(require("./wTNewsArticleCreateParams"), exports);
__exportStar(require("./wTNewsArticleUpdateParams"), exports);
__exportStar(require("./wTOpenNow"), exports);
__exportStar(require("./wTOptInList"), exports);
__exportStar(require("./wTOptInListCreationParams"), exports);
__exportStar(require("./wTOrder"), exports);
__exportStar(require("./wTOrderLineItem"), exports);
__exportStar(require("./wTOrderLineOption"), exports);
__exportStar(require("./wTOrderingSettings"), exports);
__exportStar(require("./wTOrderingSettingsUpdateParams"), exports);
__exportStar(require("./wTOtpChannel"), exports);
__exportStar(require("./wTPassBrandKit"), exports);
__exportStar(require("./wTPassStyleResponse"), exports);
__exportStar(require("./wTPassStyleResponseApple"), exports);
__exportStar(require("./wTPassStyleResponseGoogle"), exports);
__exportStar(require("./wTPassStyleResponseProviders"), exports);
__exportStar(require("./wTPassStyleResponseProvidersApple"), exports);
__exportStar(require("./wTPaymentDesign"), exports);
__exportStar(require("./wTPaymentDesignCreateParams"), exports);
__exportStar(require("./wTPaymentDesignUpdateParams"), exports);
__exportStar(require("./wTPerformanceCreateParams"), exports);
__exportStar(require("./wTPerformanceUpdateParams"), exports);
__exportStar(require("./wTPlanTier"), exports);
__exportStar(require("./wTPointsAdjustParams"), exports);
__exportStar(require("./wTPointsAdjustResult"), exports);
__exportStar(require("./wTPointsAwardParams"), exports);
__exportStar(require("./wTPointsAwardResult"), exports);
__exportStar(require("./wTPointsAwardUndoResult"), exports);
__exportStar(require("./wTPointsAwardUndoResultTierReverted"), exports);
__exportStar(require("./wTPointsLedgerEntry"), exports);
__exportStar(require("./wTPointsLedgerEntryType"), exports);
__exportStar(require("./wTPointsLedgerPage"), exports);
__exportStar(require("./wTPointsSettings"), exports);
__exportStar(require("./wTPointsSettingsSaveParams"), exports);
__exportStar(require("./wTPointsSkipReason"), exports);
__exportStar(require("./wTPointsTierReverted"), exports);
__exportStar(require("./wTPosMachine"), exports);
__exportStar(require("./wTPosMachineCreateParams"), exports);
__exportStar(require("./wTPosMachineUpdateParams"), exports);
__exportStar(require("./wTPrivacyRequestChannel"), exports);
__exportStar(require("./wTPrizeGamePlacement"), exports);
__exportStar(require("./wTPrizeGamePlayLimitPeriod"), exports);
__exportStar(require("./wTPrizeGamePlayRequest"), exports);
__exportStar(require("./wTPrizeGamePlayResult"), exports);
__exportStar(require("./wTPrizeGamePlayResultOutcome"), exports);
__exportStar(require("./wTPrizeGamePlayResultPrize"), exports);
__exportStar(require("./wTPrizeGameState"), exports);
__exportStar(require("./wTPrizeGameStateEntry"), exports);
__exportStar(require("./wTPrizeGameTrigger"), exports);
__exportStar(require("./wTPrizeGameType"), exports);
__exportStar(require("./wTPrizeItemRules"), exports);
__exportStar(require("./wTPrizePromotion"), exports);
__exportStar(require("./wTPrizePromotionCreateParams"), exports);
__exportStar(require("./wTPrizePromotionItem"), exports);
__exportStar(require("./wTPrizePromotionItemCreateParams"), exports);
__exportStar(require("./wTPrizePromotionLargePoolStates"), exports);
__exportStar(require("./wTPrizePromotionPrizeTier"), exports);
__exportStar(require("./wTPrizePromotionUpdateParams"), exports);
__exportStar(require("./wTProductCreateParams"), exports);
__exportStar(require("./wTProductUpdateParams"), exports);
__exportStar(require("./wTPromoCodeCreateParams"), exports);
__exportStar(require("./wTPromoCodeUpdateParams"), exports);
__exportStar(require("./wTPublicBranding"), exports);
__exportStar(require("./wTPublicItemBranding"), exports);
__exportStar(require("./wTPublicVanityPage"), exports);
__exportStar(require("./wTPublicVanityPageMerchant"), exports);
__exportStar(require("./wTQRCodeDesign"), exports);
__exportStar(require("./wTQRCodeDesignCreateParams"), exports);
__exportStar(require("./wTQRCodeDesignUpdateParams"), exports);
__exportStar(require("./wTQuickLink"), exports);
__exportStar(require("./wTQuickLinkCreateParams"), exports);
__exportStar(require("./wTQuickLinkLinkBookSectionID"), exports);
__exportStar(require("./wTQuickLinkSectionCreateParams"), exports);
__exportStar(require("./wTQuickLinkSectionUpdateParams"), exports);
__exportStar(require("./wTQuickLinkUpdateParams"), exports);
__exportStar(require("./wTQuietHoursStatus"), exports);
__exportStar(require("./wTRelatedItemAdminRef"), exports);
__exportStar(require("./wTRelatedItemRef"), exports);
__exportStar(require("./wTRelatedItemSearchResult"), exports);
__exportStar(require("./wTRelatedItemSearchResults"), exports);
__exportStar(require("./wTRelatedItemSourceType"), exports);
__exportStar(require("./wTRelatedItemStatus"), exports);
__exportStar(require("./wTRelatedItemType"), exports);
__exportStar(require("./wTRelatedItemUsage"), exports);
__exportStar(require("./wTRelatedItems"), exports);
__exportStar(require("./wTRelatedItemsUpdate"), exports);
__exportStar(require("./wTRole"), exports);
__exportStar(require("./wTRoomAmenity"), exports);
__exportStar(require("./wTRoomRateCreateParams"), exports);
__exportStar(require("./wTRoomRateUpdateParams"), exports);
__exportStar(require("./wTRoomSizeUnit"), exports);
__exportStar(require("./wTSMSAcquirePhoneNumber"), exports);
__exportStar(require("./wTSMSImportOptInListSubscribers"), exports);
__exportStar(require("./wTSMSImportedListCreate"), exports);
__exportStar(require("./wTSMSOptInListSourceCreate"), exports);
__exportStar(require("./wTSMSUpdatePhoneNumberConfig"), exports);
__exportStar(require("./wTSegmentAdvisory"), exports);
__exportStar(require("./wTSegmentAdvisoryRecommend"), exports);
__exportStar(require("./wTSegmentEstimate"), exports);
__exportStar(require("./wTSegmentEstimateEncoding"), exports);
__exportStar(require("./wTSegmentEstimateRequest"), exports);
__exportStar(require("./wTSendFreeze"), exports);
__exportStar(require("./wTSendFreezeStatus"), exports);
__exportStar(require("./wTServiceCreateParams"), exports);
__exportStar(require("./wTServiceUpdateParams"), exports);
__exportStar(require("./wTSettingsSetPassword"), exports);
__exportStar(require("./wTShareActivityReport"), exports);
__exportStar(require("./wTShareActivityRow"), exports);
__exportStar(require("./wTSmsCreditGrant"), exports);
__exportStar(require("./wTSmsCreditGrantCreate"), exports);
__exportStar(require("./wTSmsCreditOverdraftUpdate"), exports);
__exportStar(require("./wTSmsCreditSummary"), exports);
__exportStar(require("./wTSmsSubscriberCreateParams"), exports);
__exportStar(require("./wTSmsSubscriberCreateParamsWalletUI"), exports);
__exportStar(require("./wTSmsSubscriberUpdateParams"), exports);
__exportStar(require("./wTStaticVoucher"), exports);
__exportStar(require("./wTStaticVoucherCampaign"), exports);
__exportStar(require("./wTStaticVoucherCampaignPreviewMessagesByPage"), exports);
__exportStar(require("./wTStaticVoucherCreateParams"), exports);
__exportStar(require("./wTStaticVoucherUpdateParams"), exports);
__exportStar(require("./wTSystemApprovePhoneNumber"), exports);
__exportStar(require("./wTSystemRoleCreate"), exports);
__exportStar(require("./wTTCPAFilter"), exports);
__exportStar(require("./wTTCPAOpt"), exports);
__exportStar(require("./wTTCPAOptListID"), exports);
__exportStar(require("./wTTCPAOptSourceID"), exports);
__exportStar(require("./wTTCPAPrivacyRequest"), exports);
__exportStar(require("./wTTCPAPrivacyRequestForMerchant"), exports);
__exportStar(require("./wTTCPAPrivacyRequestForMerchantMerchantID"), exports);
__exportStar(require("./wTTCPAPrivacyRequestResult"), exports);
__exportStar(require("./wTTicket"), exports);
__exportStar(require("./wTTicketCreateParams"), exports);
__exportStar(require("./wTTicketImportStarted"), exports);
__exportStar(require("./wTTicketReachStats"), exports);
__exportStar(require("./wTTicketUpdateParams"), exports);
__exportStar(require("./wTTierThresholdApplyResult"), exports);
__exportStar(require("./wTTierThresholdDirection"), exports);
__exportStar(require("./wTTierThresholdParams"), exports);
__exportStar(require("./wTTierThresholdPreview"), exports);
__exportStar(require("./wTTierThresholdUndoParams"), exports);
__exportStar(require("./wTTierThresholdUndoResult"), exports);
__exportStar(require("./wTTierThresholdVersion"), exports);
__exportStar(require("./wTTierThresholdVersionKind"), exports);
__exportStar(require("./wTTrafficClass"), exports);
__exportStar(require("./wTTwilioRequestAuthyCode"), exports);
__exportStar(require("./wTTwilioVerifyAuthyCode"), exports);
__exportStar(require("./wTTwilioVerifyAuthyCodeResponse"), exports);
__exportStar(require("./wTTwoFactorCode"), exports);
__exportStar(require("./wTTwoFactorDisable"), exports);
__exportStar(require("./wTTwoFactorRecoveryCodes"), exports);
__exportStar(require("./wTTwoFactorSetup"), exports);
__exportStar(require("./wTTwoFactorSetupRequest"), exports);
__exportStar(require("./wTTwoFactorStatus"), exports);
__exportStar(require("./wTVenueAgeLimit"), exports);
__exportStar(require("./wTVideoCreateParams"), exports);
__exportStar(require("./wTVideoOrientation"), exports);
__exportStar(require("./wTVideoPlaybackSource"), exports);
__exportStar(require("./wTVideoPlaybackSourceType"), exports);
__exportStar(require("./wTVideoStatus"), exports);
__exportStar(require("./wTVideoUpdateParams"), exports);
__exportStar(require("./wTVideoUploadProvision"), exports);
__exportStar(require("./wTVideoUploadProvisionParams"), exports);
__exportStar(require("./wTVideoUploadProvisionProvider"), exports);
__exportStar(require("./wTVirtualBusinessCardCreateParams"), exports);
__exportStar(require("./wTVirtualBusinessCardUpdateParams"), exports);
__exportStar(require("./wTWalletConfigurationSaveWalletRecord"), exports);
__exportStar(require("./wTWalletConfigurationSaveWalletRecordApplePassStyle"), exports);
__exportStar(require("./wTWalletConfigurationSaveWalletRecordDonationLabel"), exports);
__exportStar(require("./wTWalletConfigurationSaveWalletRecordGooglePassStyle"), exports);
__exportStar(require("./wTWalletConfigurationSaveWalletRecordPassBrandKit"), exports);
__exportStar(require("./wTWalletConfigurationSaveWalletRecordSmsOptInSourceID"), exports);
__exportStar(require("./wTWalletCornerStyle"), exports);
__exportStar(require("./wTWalletHeaderStyle"), exports);
__exportStar(require("./wTWalletItemRedemption"), exports);
__exportStar(require("./wTWalletMenuSectionColors"), exports);
__exportStar(require("./wTWalletMenuStyle"), exports);
__exportStar(require("./wTWalletObjectPrefixCounts"), exports);
__exportStar(require("./wTWalletOrdering"), exports);
__exportStar(require("./wTWalletPageView"), exports);
__exportStar(require("./wTWalletPageViewCount"), exports);
__exportStar(require("./wTWalletPageViewGeoPoint"), exports);
__exportStar(require("./wTWalletPassProvider"), exports);
__exportStar(require("./wTWalletSectionAccess"), exports);
__exportStar(require("./wTWalletSectionTopItem"), exports);
__exportStar(require("./wTWalletSectionViews"), exports);
__exportStar(require("./wTWebsiteWidget"), exports);
__exportStar(require("./wTWebsiteWidgetEmbedders"), exports);
__exportStar(require("./wTWebsiteWidgetOriginsUpdate"), exports);
__exportStar(require("./wTWhatsAppInboundWebhook"), exports);
__exportStar(require("./wTWhatsAppStatusCallback"), exports);
__exportStar(require("./walletConfiguration"), exports);
__exportStar(require("./walletPageView"), exports);
__exportStar(require("./webpage"), exports);
__exportStar(require("./whatsNewArticle"), exports);
__exportStar(require("./whatsNewStage"), exports);
const a2PApplicationSubmission_1 = require("./a2PApplicationSubmission");
const a2PBillingConsent_1 = require("./a2PBillingConsent");
const a2PGovernmentSubmission_1 = require("./a2PGovernmentSubmission");
const a2PNonProfitSubmission_1 = require("./a2PNonProfitSubmission");
const a2PPublicSubmission_1 = require("./a2PPublicSubmission");
const a2PSoleProprietorSubmission_1 = require("./a2PSoleProprietorSubmission");
const a2PStandardSubmission_1 = require("./a2PStandardSubmission");
const advertisementCredit_1 = require("./advertisementCredit");
const advertisementCreditBroadcast_1 = require("./advertisementCreditBroadcast");
const advertisementCreditScan_1 = require("./advertisementCreditScan");
const amenity_1 = require("./amenity");
const amenityAccess_1 = require("./amenityAccess");
const amenityActionType_1 = require("./amenityActionType");
const amenityBadge_1 = require("./amenityBadge");
const amenityHours_1 = require("./amenityHours");
const amenityId_1 = require("./amenityId");
const amenityOpenNow_1 = require("./amenityOpenNow");
const announcement_1 = require("./announcement");
const applicableTerminals_1 = require("./applicableTerminals");
const assistant_1 = require("./assistant");
const authError_1 = require("./authError");
const availablePhoneNumbersRequest_1 = require("./availablePhoneNumbersRequest");
const browserDetails_1 = require("./browserDetails");
const businessClassification_1 = require("./businessClassification");
const businessClassificationGovernment_1 = require("./businessClassificationGovernment");
const businessClassificationNonProfit_1 = require("./businessClassificationNonProfit");
const businessClassificationPrivate_1 = require("./businessClassificationPrivate");
const businessClassificationPublic_1 = require("./businessClassificationPublic");
const businessIndustry_1 = require("./businessIndustry");
const businessIndustryGOVERNMENT_1 = require("./businessIndustryGOVERNMENT");
const businessIndustryNOTFORPROFIT_1 = require("./businessIndustryNOTFORPROFIT");
const businessRegionsOfOperation_1 = require("./businessRegionsOfOperation");
const businessRegistrationIdentifier_1 = require("./businessRegistrationIdentifier");
const businessStockExchanges_1 = require("./businessStockExchanges");
const businessType_1 = require("./businessType");
const businessTypeNonProfit_1 = require("./businessTypeNonProfit");
const businessTypeSoleProprietorship_1 = require("./businessTypeSoleProprietorship");
const cSPViolationSummaryRow_1 = require("./cSPViolationSummaryRow");
const chatCompletionAudio_1 = require("./chatCompletionAudio");
const chatCompletionMessage_1 = require("./chatCompletionMessage");
const chatCompletionMessageAudio_1 = require("./chatCompletionMessageAudio");
const chatCompletionMessageFunctionCall_1 = require("./chatCompletionMessageFunctionCall");
const chatCompletionMessageToolCall_1 = require("./chatCompletionMessageToolCall");
const chatCompletionMessageToolCallFunction_1 = require("./chatCompletionMessageToolCallFunction");
const claimTicketRequest_1 = require("./claimTicketRequest");
const contentStatus_1 = require("./contentStatus");
const createFile200Response_1 = require("./createFile200Response");
const createRunOnThreadRequest_1 = require("./createRunOnThreadRequest");
const createStaticVoucherCampaign_1 = require("./createStaticVoucherCampaign");
const createStaticVoucherCampaignWithVoucherWithCSV_1 = require("./createStaticVoucherCampaignWithVoucherWithCSV");
const dining_1 = require("./dining");
const diningDressCode_1 = require("./diningDressCode");
const document_1 = require("./document");
const duplicateRowFound_1 = require("./duplicateRowFound");
const dynamicVoucher_1 = require("./dynamicVoucher");
const dynamicVoucherBroadcast_1 = require("./dynamicVoucherBroadcast");
const dynamicVoucherBroadcastListType_1 = require("./dynamicVoucherBroadcastListType");
const dynamicVoucherTemporalDecreaseFrequencyType_1 = require("./dynamicVoucherTemporalDecreaseFrequencyType");
const emailSubscriber_1 = require("./emailSubscriber");
const employee_1 = require("./employee");
const employeeAPIKey_1 = require("./employeeAPIKey");
const employeeActivityLog_1 = require("./employeeActivityLog");
const employeeAlert_1 = require("./employeeAlert");
const employeeChromeTheme_1 = require("./employeeChromeTheme");
const employeeScheduleStartDay_1 = require("./employeeScheduleStartDay");
const employeeScheduleStartHour_1 = require("./employeeScheduleStartHour");
const employeeScheduleStartMeridiem_1 = require("./employeeScheduleStartMeridiem");
const employeeScheduleStartMinute_1 = require("./employeeScheduleStartMinute");
const entityTooLarge_1 = require("./entityTooLarge");
const exportDataFile_1 = require("./exportDataFile");
const falsumError_1 = require("./falsumError");
const falsumField_1 = require("./falsumField");
const feature_1 = require("./feature");
const fetchAdvertisementCreditScansFromListRequest_1 = require("./fetchAdvertisementCreditScansFromListRequest");
const fetchAllCountries200ResponseInner_1 = require("./fetchAllCountries200ResponseInner");
const fetchAllLedgerTransactions200Response_1 = require("./fetchAllLedgerTransactions200Response");
const fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner_1 = require("./fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner");
const fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType_1 = require("./fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType");
const fetchCustomerTicketsWithTokenRequest_1 = require("./fetchCustomerTicketsWithTokenRequest");
const fetchImportedListRecipientsByPage200Response_1 = require("./fetchImportedListRecipientsByPage200Response");
const fetchInboundSMSByPage200Response_1 = require("./fetchInboundSMSByPage200Response");
const fetchIndustry200Response_1 = require("./fetchIndustry200Response");
const fetchIndustry200ResponseAnyOf_1 = require("./fetchIndustry200ResponseAnyOf");
const fetchIndustry200ResponseAnyOf1_1 = require("./fetchIndustry200ResponseAnyOf1");
const fetchMembersCount200Response_1 = require("./fetchMembersCount200Response");
const fetchMerchantURLRequestsPaged200Response_1 = require("./fetchMerchantURLRequestsPaged200Response");
const fetchOptInListSubscribersByPage200Response_1 = require("./fetchOptInListSubscribersByPage200Response");
const fetchOutboundSMSByPage200Response_1 = require("./fetchOutboundSMSByPage200Response");
const fetchPerformanceTicketsPage200Response_1 = require("./fetchPerformanceTicketsPage200Response");
const fetchStaticVouchersPage200Response_1 = require("./fetchStaticVouchersPage200Response");
const forbiddenRequest_1 = require("./forbiddenRequest");
const foreignKeyDoesNotExist_1 = require("./foreignKeyDoesNotExist");
const gaming_1 = require("./gaming");
const gamingAgeLimit_1 = require("./gamingAgeLimit");
const helpDeskRequest_1 = require("./helpDeskRequest");
const imageGrid_1 = require("./imageGrid");
const importTicketsFromFile409Response_1 = require("./importTicketsFromFile409Response");
const importTicketsRequest_1 = require("./importTicketsRequest");
const importedList_1 = require("./importedList");
const importedListRecipient_1 = require("./importedListRecipient");
const inboundSMS_1 = require("./inboundSMS");
const internalServerError500_1 = require("./internalServerError500");
const jobPosition_1 = require("./jobPosition");
const ledgerEntry_1 = require("./ledgerEntry");
const ledgerEntryParentObjectID_1 = require("./ledgerEntryParentObjectID");
const ledgerEntryTransactionType_1 = require("./ledgerEntryTransactionType");
const linkBook_1 = require("./linkBook");
const linkBookSection_1 = require("./linkBookSection");
const loginStatus200Response_1 = require("./loginStatus200Response");
const lounge_1 = require("./lounge");
const mSAnalyticsMemberCountPartitionedByDate_1 = require("./mSAnalyticsMemberCountPartitionedByDate");
const mSAnalyticsMemberPointsRedeemedPartitionedByDate_1 = require("./mSAnalyticsMemberPointsRedeemedPartitionedByDate");
const mSAnalyticsMemberPointsRefundedPartitionedByDate_1 = require("./mSAnalyticsMemberPointsRefundedPartitionedByDate");
const mSAnalyticsMembershipTierAmountRedeemedPartitionedByDate_1 = require("./mSAnalyticsMembershipTierAmountRedeemedPartitionedByDate");
const mSAnalyticsMembershipTierAmountRefundedPartitionedByDate_1 = require("./mSAnalyticsMembershipTierAmountRefundedPartitionedByDate");
const mSMemberHistory_1 = require("./mSMemberHistory");
const mSMemberHistoryPagination_1 = require("./mSMemberHistoryPagination");
const mSMemberRedemption_1 = require("./mSMemberRedemption");
const mSMemberRedemptionPagination_1 = require("./mSMemberRedemptionPagination");
const mSMemberRedemptionRegisterID_1 = require("./mSMemberRedemptionRegisterID");
const mSMemberRedemptionTransactionType_1 = require("./mSMemberRedemptionTransactionType");
const mSMembershipTierHistory_1 = require("./mSMembershipTierHistory");
const mSMembershipTierHistoryPagination_1 = require("./mSMembershipTierHistoryPagination");
const mSMembershipTierRedemption_1 = require("./mSMembershipTierRedemption");
const mSMembershipTierRedemptionPagination_1 = require("./mSMembershipTierRedemptionPagination");
const mSMerchantCreditHistory_1 = require("./mSMerchantCreditHistory");
const mSMerchantCreditHistoryPagination_1 = require("./mSMerchantCreditHistoryPagination");
const mSMerchantCreditRedemption_1 = require("./mSMerchantCreditRedemption");
const mSMerchantCreditRedemptionPagination_1 = require("./mSMerchantCreditRedemptionPagination");
const mediaFile_1 = require("./mediaFile");
const member_1 = require("./member");
const memberSearch_1 = require("./memberSearch");
const memberSearchSearchKey_1 = require("./memberSearchSearchKey");
const memberSearchSortKey_1 = require("./memberSearchSortKey");
const merchant_1 = require("./merchant");
const merchantCreditSearch_1 = require("./merchantCreditSearch");
const merchantNotInitialized_1 = require("./merchantNotInitialized");
const merchantTermsDocumentType_1 = require("./merchantTermsDocumentType");
const merchantURL_1 = require("./merchantURL");
const message_1 = require("./message");
const moduleError_1 = require("./moduleError");
const newsArticle_1 = require("./newsArticle");
const notFound_1 = require("./notFound");
const oAIAssistantUpdateParams_1 = require("./oAIAssistantUpdateParams");
const oAIAssistantUpdateParamsCreateParams_1 = require("./oAIAssistantUpdateParamsCreateParams");
const optInList_1 = require("./optInList");
const optInListSource_1 = require("./optInListSource");
const optInListSubscriber_1 = require("./optInListSubscriber");
const optInListSubscriberOptInSourceID_1 = require("./optInListSubscriberOptInSourceID");
const order_1 = require("./order");
const orderStatus_1 = require("./orderStatus");
const outboundSMS_1 = require("./outboundSMS");
const outboundSMSPaymentObjectBroadcastID_1 = require("./outboundSMSPaymentObjectBroadcastID");
const outboundSMSStatus_1 = require("./outboundSMSStatus");
const paginatedWTMembers_1 = require("./paginatedWTMembers");
const paginatedWTMerchantCredits_1 = require("./paginatedWTMerchantCredits");
const paginationRequestWithIDAndWithoutSortOptions_1 = require("./paginationRequestWithIDAndWithoutSortOptions");
const paginationRequestWithSortOptions_1 = require("./paginationRequestWithSortOptions");
const paginationRequestWithSortOptionsSortOrder_1 = require("./paginationRequestWithSortOptionsSortOrder");
const paymentDesign_1 = require("./paymentDesign");
const performance_1 = require("./performance");
const phoneNumber_1 = require("./phoneNumber");
const phoneNumberCapabilities_1 = require("./phoneNumberCapabilities");
const pickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile_1 = require("./pickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile");
const pickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition_1 = require("./pickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition");
const pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive_1 = require("./pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive");
const pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID_1 = require("./pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID");
const pickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID_1 = require("./pickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID");
const pickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId_1 = require("./pickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId");
const pickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier_1 = require("./pickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier");
const pickMSMemberExcludeKeyofMSMemberMemberIdentifier_1 = require("./pickMSMemberExcludeKeyofMSMemberMemberIdentifier");
const pickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier_1 = require("./pickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier");
const pickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier_1 = require("./pickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier");
const pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey_1 = require("./pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey");
const pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder_1 = require("./pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder");
const pickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded_1 = require("./pickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded");
const pickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID_1 = require("./pickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID");
const pickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId_1 = require("./pickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId");
const pickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId_1 = require("./pickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId");
const pickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs_1 = require("./pickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs");
const pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount_1 = require("./pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount");
const pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID_1 = require("./pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID");
const pickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId_1 = require("./pickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId");
const pickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId_1 = require("./pickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId");
const pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone_1 = require("./pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone");
const pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID_1 = require("./pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID");
const pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus_1 = require("./pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus");
const pickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID_1 = require("./pickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID");
const pickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt_1 = require("./pickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt");
const pickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId_1 = require("./pickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId");
const pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate_1 = require("./pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate");
const pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType_1 = require("./pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType");
const pickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType_1 = require("./pickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType");
const pickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym_1 = require("./pickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym");
const pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId_1 = require("./pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId");
const pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType_1 = require("./pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType");
const pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt_1 = require("./pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt");
const pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID_1 = require("./pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID");
const pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType_1 = require("./pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType");
const pickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId_1 = require("./pickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId");
const pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail_1 = require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail");
const pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay_1 = require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay");
const pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour_1 = require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour");
const pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem_1 = require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem");
const pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute_1 = require("./pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute");
const pickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber_1 = require("./pickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber");
const pickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID_1 = require("./pickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID");
const pickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId_1 = require("./pickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId");
const pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID_1 = require("./pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID");
const pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus_1 = require("./pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus");
const pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix_1 = require("./pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix");
const pickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId_1 = require("./pickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId");
const pickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime_1 = require("./pickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime");
const pickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID_1 = require("./pickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID");
const plan_1 = require("./plan");
const portalPage_1 = require("./portalPage");
const presignedPost_1 = require("./presignedPost");
const presignedPostFields_1 = require("./presignedPostFields");
const product_1 = require("./product");
const productKey_1 = require("./productKey");
const productTaxBehavior_1 = require("./productTaxBehavior");
const productUpdateEntry_1 = require("./productUpdateEntry");
const productUpdateIngestAck_1 = require("./productUpdateIngestAck");
const productUpdateIngestBody_1 = require("./productUpdateIngestBody");
const productUpdateType_1 = require("./productUpdateType");
const profileStatuses_1 = require("./profileStatuses");
const promoCode_1 = require("./promoCode");
const qRCodeDesign_1 = require("./qRCodeDesign");
const reachPerformanceStats_1 = require("./reachPerformanceStats");
const request_1 = require("./request");
const response_1 = require("./response");
const role_1 = require("./role");
const roleAuditLog_1 = require("./roleAuditLog");
const roomRate_1 = require("./roomRate");
const roomRateRoomSizeUnit_1 = require("./roomRateRoomSizeUnit");
const sSImportedListRecipientCreateParams_1 = require("./sSImportedListRecipientCreateParams");
const sSOptInSource_1 = require("./sSOptInSource");
const sSOutboundStatuses_1 = require("./sSOutboundStatuses");
const saveMerchantCreditPaymentDesignRequest_1 = require("./saveMerchantCreditPaymentDesignRequest");
const saveTicketSettingsRequest_1 = require("./saveTicketSettingsRequest");
const seatCount_1 = require("./seatCount");
const service_1 = require("./service");
const setDefaultPaymentMethodRequest_1 = require("./setDefaultPaymentMethodRequest");
const simpleSMSBroadcast_1 = require("./simpleSMSBroadcast");
const smsSubscriber_1 = require("./smsSubscriber");
const sortDirection_1 = require("./sortDirection");
const staticVoucher_1 = require("./staticVoucher");
const staticVoucherCampaign_1 = require("./staticVoucherCampaign");
const staticVoucherCampaignBroadcast_1 = require("./staticVoucherCampaignBroadcast");
const staticVoucherCampaignBroadcastBroadcastStatus_1 = require("./staticVoucherCampaignBroadcastBroadcastStatus");
const staticVoucherCampaignBroadcastPaymentObjectPrefix_1 = require("./staticVoucherCampaignBroadcastPaymentObjectPrefix");
const staticVoucherCampaignUpdate_1 = require("./staticVoucherCampaignUpdate");
const staticVoucherCampaignValueType_1 = require("./staticVoucherCampaignValueType");
const staticVoucherId_1 = require("./staticVoucherId");
const status_1 = require("./status");
const subscriptionFeature_1 = require("./subscriptionFeature");
const subscriptionPlan_1 = require("./subscriptionPlan");
const subscriptionPlanAnnual_1 = require("./subscriptionPlanAnnual");
const subscriptionProduct_1 = require("./subscriptionProduct");
const subscriptionProductValueBasis_1 = require("./subscriptionProductValueBasis");
const tcpa_1 = require("./tcpa");
const thread_1 = require("./thread");
const ticket_1 = require("./ticket");
const ticketSortKeys_1 = require("./ticketSortKeys");
const trafficClass_1 = require("./trafficClass");
const trustBundleStatuses_1 = require("./trustBundleStatuses");
const updateChromeThemePreferenceRequest_1 = require("./updateChromeThemePreferenceRequest");
const updateChromeThemePreferenceRequestChromeTheme_1 = require("./updateChromeThemePreferenceRequestChromeTheme");
const updateEmailNotificationPreferenceRequest_1 = require("./updateEmailNotificationPreferenceRequest");
const updatePageTipsPreferenceRequest_1 = require("./updatePageTipsPreferenceRequest");
const updateStaticVoucherCampaignWithVoucher_1 = require("./updateStaticVoucherCampaignWithVoucher");
const vSCampaignGeneratedMessage_1 = require("./vSCampaignGeneratedMessage");
const vSCampaignGeneratedMessagePagination_1 = require("./vSCampaignGeneratedMessagePagination");
const vSDynamicVoucherStatus_1 = require("./vSDynamicVoucherStatus");
const vectorStore_1 = require("./vectorStore");
const video_1 = require("./video");
const videoProvider_1 = require("./videoProvider");
const virtualBusinessCard_1 = require("./virtualBusinessCard");
const wTA2PApplicationUpdateParams_1 = require("./wTA2PApplicationUpdateParams");
const wTAdvertisementCredit_1 = require("./wTAdvertisementCredit");
const wTAdvertisementCreditCreateParams_1 = require("./wTAdvertisementCreditCreateParams");
const wTAdvertisementCreditScan_1 = require("./wTAdvertisementCreditScan");
const wTAdvertisementCreditUpdateParams_1 = require("./wTAdvertisementCreditUpdateParams");
const wTAgeRestriction_1 = require("./wTAgeRestriction");
const wTAmenityAccess_1 = require("./wTAmenityAccess");
const wTAmenityCreateParams_1 = require("./wTAmenityCreateParams");
const wTAmenityUpdateParams_1 = require("./wTAmenityUpdateParams");
const wTAndroidKeystoreResponse_1 = require("./wTAndroidKeystoreResponse");
const wTApplePassStyle_1 = require("./wTApplePassStyle");
const wTAuthenticationCheckSessionTokenStatusResponse_1 = require("./wTAuthenticationCheckSessionTokenStatusResponse");
const wTAuthenticationForgotPassword_1 = require("./wTAuthenticationForgotPassword");
const wTAuthenticationLoginRequest_1 = require("./wTAuthenticationLoginRequest");
const wTAuthenticationLoginResponse_1 = require("./wTAuthenticationLoginResponse");
const wTAuthenticationLoginSecondFactorRequest_1 = require("./wTAuthenticationLoginSecondFactorRequest");
const wTAuthenticationRegister_1 = require("./wTAuthenticationRegister");
const wTAuthenticationRequestResetPassword_1 = require("./wTAuthenticationRequestResetPassword");
const wTAuthenticationResendVerification_1 = require("./wTAuthenticationResendVerification");
const wTAuthenticationResetPassword_1 = require("./wTAuthenticationResetPassword");
const wTAuthenticationSSOLoginForDiscourse_1 = require("./wTAuthenticationSSOLoginForDiscourse");
const wTAuthenticationVerifyEmail_1 = require("./wTAuthenticationVerifyEmail");
const wTAutoResponder_1 = require("./wTAutoResponder");
const wTAutoResponderCreateParams_1 = require("./wTAutoResponderCreateParams");
const wTAutoResponderHit_1 = require("./wTAutoResponderHit");
const wTAutoResponderHitOutcome_1 = require("./wTAutoResponderHitOutcome");
const wTAutoResponderUpdateParams_1 = require("./wTAutoResponderUpdateParams");
const wTBillingChangePlan_1 = require("./wTBillingChangePlan");
const wTBillingChangePlanBillingCadence_1 = require("./wTBillingChangePlanBillingCadence");
const wTBillingKeepPlanResponse_1 = require("./wTBillingKeepPlanResponse");
const wTBillingSavePaymentMethod_1 = require("./wTBillingSavePaymentMethod");
const wTBillingSetIndustry_1 = require("./wTBillingSetIndustry");
const wTBillingVerifyPaymentMethodResponse_1 = require("./wTBillingVerifyPaymentMethodResponse");
const wTBillingVerifyPaymentMethodResponseBillingCadence_1 = require("./wTBillingVerifyPaymentMethodResponseBillingCadence");
const wTBrandingFooterLink_1 = require("./wTBrandingFooterLink");
const wTCartLineInput_1 = require("./wTCartLineInput");
const wTCartLineOption_1 = require("./wTCartLineOption");
const wTCartLineProblem_1 = require("./wTCartLineProblem");
const wTCartLineQuote_1 = require("./wTCartLineQuote");
const wTCartPriceRequest_1 = require("./wTCartPriceRequest");
const wTCartQuote_1 = require("./wTCartQuote");
const wTCertificateDealCreateRequest_1 = require("./wTCertificateDealCreateRequest");
const wTCertificateDealCreateRequestEntitlementType_1 = require("./wTCertificateDealCreateRequestEntitlementType");
const wTCertificateEntitlementSnapshot_1 = require("./wTCertificateEntitlementSnapshot");
const wTCertificatePurchaseRequest_1 = require("./wTCertificatePurchaseRequest");
const wTConnectAccountStatus_1 = require("./wTConnectAccountStatus");
const wTConnectMoney_1 = require("./wTConnectMoney");
const wTConnectOnboardingLinkRequest_1 = require("./wTConnectOnboardingLinkRequest");
const wTConnectOnboardingLinkResponse_1 = require("./wTConnectOnboardingLinkResponse");
const wTConnectOnboardingStatus_1 = require("./wTConnectOnboardingStatus");
const wTConnectPaymentsSummary_1 = require("./wTConnectPaymentsSummary");
const wTConnectPaymentsSummaryBalance_1 = require("./wTConnectPaymentsSummaryBalance");
const wTConnectRequirements_1 = require("./wTConnectRequirements");
const wTCountResult_1 = require("./wTCountResult");
const wTCurrentMerchantTermsVersion_1 = require("./wTCurrentMerchantTermsVersion");
const wTCustomDomain_1 = require("./wTCustomDomain");
const wTCustomDomainAdoption_1 = require("./wTCustomDomainAdoption");
const wTCustomDomainError_1 = require("./wTCustomDomainError");
const wTCustomDomainRequest_1 = require("./wTCustomDomainRequest");
const wTCustomDomainState_1 = require("./wTCustomDomainState");
const wTCustomDomainTXT_1 = require("./wTCustomDomainTXT");
const wTCustomerSearchByMemberID_1 = require("./wTCustomerSearchByMemberID");
const wTCustomerSearchByPhoneNumber_1 = require("./wTCustomerSearchByPhoneNumber");
const wTDiningCreateParams_1 = require("./wTDiningCreateParams");
const wTDiningUpdateParams_1 = require("./wTDiningUpdateParams");
const wTDisclosureBasis_1 = require("./wTDisclosureBasis");
const wTDressCode_1 = require("./wTDressCode");
const wTDynamicVoucher_1 = require("./wTDynamicVoucher");
const wTDynamicVoucherCreateParams_1 = require("./wTDynamicVoucherCreateParams");
const wTDynamicVoucherRedemption_1 = require("./wTDynamicVoucherRedemption");
const wTDynamicVoucherRedemptionTransactionType_1 = require("./wTDynamicVoucherRedemptionTransactionType");
const wTDynamicVoucherSummary_1 = require("./wTDynamicVoucherSummary");
const wTDynamicVoucherSummaryStatus_1 = require("./wTDynamicVoucherSummaryStatus");
const wTDynamicVoucherUpdateParams_1 = require("./wTDynamicVoucherUpdateParams");
const wTEarlyOptIn_1 = require("./wTEarlyOptIn");
const wTEarlyOptInCount_1 = require("./wTEarlyOptInCount");
const wTEarlyOptInImportRequest_1 = require("./wTEarlyOptInImportRequest");
const wTEarlyOptInImportResult_1 = require("./wTEarlyOptInImportResult");
const wTEarlyOptInPage_1 = require("./wTEarlyOptInPage");
const wTEarlyOptInSkipCount_1 = require("./wTEarlyOptInSkipCount");
const wTEarlyOptInTier_1 = require("./wTEarlyOptInTier");
const wTEmailSubscriberCreateParams_1 = require("./wTEmailSubscriberCreateParams");
const wTEmailSubscriberCreateParamsWalletUI_1 = require("./wTEmailSubscriberCreateParamsWalletUI");
const wTEmailSubscriberUpdateParams_1 = require("./wTEmailSubscriberUpdateParams");
const wTEmployee_1 = require("./wTEmployee");
const wTEmployeeAPIKey_1 = require("./wTEmployeeAPIKey");
const wTEmployeeAPIKeyCreateParams_1 = require("./wTEmployeeAPIKeyCreateParams");
const wTEmployeeAPIKeyUpdateParams_1 = require("./wTEmployeeAPIKeyUpdateParams");
const wTEmployeeAlertServiceCreate_1 = require("./wTEmployeeAlertServiceCreate");
const wTEmployeeAlertStatus_1 = require("./wTEmployeeAlertStatus");
const wTEmployeeCreate_1 = require("./wTEmployeeCreate");
const wTEmployeeCreateDocument_1 = require("./wTEmployeeCreateDocument");
const wTEmployeeCreateMediaFile_1 = require("./wTEmployeeCreateMediaFile");
const wTEmployeeFileCreate_1 = require("./wTEmployeeFileCreate");
const wTEmployeeImportRecords_1 = require("./wTEmployeeImportRecords");
const wTEmployeeNotification_1 = require("./wTEmployeeNotification");
const wTEmployeeNotificationType_1 = require("./wTEmployeeNotificationType");
const wTEmployeePeerRoles_1 = require("./wTEmployeePeerRoles");
const wTEmployeeS3FilePresign_1 = require("./wTEmployeeS3FilePresign");
const wTEmployeeS3FilePresignContext_1 = require("./wTEmployeeS3FilePresignContext");
const wTEmployeeScheduleSMSCampaignBroadcast_1 = require("./wTEmployeeScheduleSMSCampaignBroadcast");
const wTEmployeeScheduleSimpleSMS_1 = require("./wTEmployeeScheduleSimpleSMS");
const wTEmployeeScheduleSimpleSMSListType_1 = require("./wTEmployeeScheduleSimpleSMSListType");
const wTEmployeeScheduleSimpleSMSToRecipient_1 = require("./wTEmployeeScheduleSimpleSMSToRecipient");
const wTEmployeeSendHelpDeskResponse_1 = require("./wTEmployeeSendHelpDeskResponse");
const wTEmployeeUpdate_1 = require("./wTEmployeeUpdate");
const wTEmployeeUpdateRecords_1 = require("./wTEmployeeUpdateRecords");
const wTFetchWalletPaymentObjectsWithToken_1 = require("./wTFetchWalletPaymentObjectsWithToken");
const wTFinancingSoftPullRequest_1 = require("./wTFinancingSoftPullRequest");
const wTFinancingSoftPullResponse_1 = require("./wTFinancingSoftPullResponse");
const wTFulfillmentMode_1 = require("./wTFulfillmentMode");
const wTGamingCreateParams_1 = require("./wTGamingCreateParams");
const wTGamingUpdateParams_1 = require("./wTGamingUpdateParams");
const wTGiftCardPurchaseRequest_1 = require("./wTGiftCardPurchaseRequest");
const wTGiftClaimRequest_1 = require("./wTGiftClaimRequest");
const wTGooglePassStyle_1 = require("./wTGooglePassStyle");
const wTGuestAmountBreakdown_1 = require("./wTGuestAmountBreakdown");
const wTGuestAvailableCredit_1 = require("./wTGuestAvailableCredit");
const wTGuestAvailableCreditRequest_1 = require("./wTGuestAvailableCreditRequest");
const wTGuestCreatePaymentIntentRequest_1 = require("./wTGuestCreatePaymentIntentRequest");
const wTGuestCreatePaymentIntentResponse_1 = require("./wTGuestCreatePaymentIntentResponse");
const wTGuestDonationRequest_1 = require("./wTGuestDonationRequest");
const wTGuestDonationRequestType_1 = require("./wTGuestDonationRequestType");
const wTGuestOrderReceipt_1 = require("./wTGuestOrderReceipt");
const wTGuestReleaseCheckout_1 = require("./wTGuestReleaseCheckout");
const wTGuestReleaseCheckoutRequest_1 = require("./wTGuestReleaseCheckoutRequest");
const wTHours_1 = require("./wTHours");
const wTHoursSpecialDate_1 = require("./wTHoursSpecialDate");
const wTHoursWindow_1 = require("./wTHoursWindow");
const wTImageGridCreateParams_1 = require("./wTImageGridCreateParams");
const wTImageGridUpdateParams_1 = require("./wTImageGridUpdateParams");
const wTImportConsentBasis_1 = require("./wTImportConsentBasis");
const wTImportedList_1 = require("./wTImportedList");
const wTImportedListRecipientFromMembershipTierImport_1 = require("./wTImportedListRecipientFromMembershipTierImport");
const wTImportedListRecipientFromMembershipTierImportTierID_1 = require("./wTImportedListRecipientFromMembershipTierImportTierID");
const wTImportedListRecipientImport_1 = require("./wTImportedListRecipientImport");
const wTInfoGenesisLookupRequestErrors_1 = require("./wTInfoGenesisLookupRequestErrors");
const wTInfoGenesisRecordFilterParameters_1 = require("./wTInfoGenesisRecordFilterParameters");
const wTInfoGenesisRoutingIDs_1 = require("./wTInfoGenesisRoutingIDs");
const wTInfoGenesisUniquePostingIDs_1 = require("./wTInfoGenesisUniquePostingIDs");
const wTItemActionType_1 = require("./wTItemActionType");
const wTItemBadge_1 = require("./wTItemBadge");
const wTItemPhoto_1 = require("./wTItemPhoto");
const wTLeadFiConsumerProfile_1 = require("./wTLeadFiConsumerProfile");
const wTLeadFiConsumerProfileAddress_1 = require("./wTLeadFiConsumerProfileAddress");
const wTLeadFiConsumerProfileAssets_1 = require("./wTLeadFiConsumerProfileAssets");
const wTLeadFiConsumerProfileIncome_1 = require("./wTLeadFiConsumerProfileIncome");
const wTLeadFiCreditOffer_1 = require("./wTLeadFiCreditOffer");
const wTLeadFiInquiryResult_1 = require("./wTLeadFiInquiryResult");
const wTLocalInstance_1 = require("./wTLocalInstance");
const wTLoungeCreateParams_1 = require("./wTLoungeCreateParams");
const wTLoungeUpdateParams_1 = require("./wTLoungeUpdateParams");
const wTMediaFile_1 = require("./wTMediaFile");
const wTMediaFileStatus_1 = require("./wTMediaFileStatus");
const wTMediaProcessedReport_1 = require("./wTMediaProcessedReport");
const wTMediaProcessedReportStatus_1 = require("./wTMediaProcessedReportStatus");
const wTMediaUploadRequest_1 = require("./wTMediaUploadRequest");
const wTMediaUploadTicket_1 = require("./wTMediaUploadTicket");
const wTMember_1 = require("./wTMember");
const wTMemberCreationParams_1 = require("./wTMemberCreationParams");
const wTMemberUpdateAppliedReport_1 = require("./wTMemberUpdateAppliedReport");
const wTMemberUpdateAppliedReportStatus_1 = require("./wTMemberUpdateAppliedReportStatus");
const wTMemberUpdateJob_1 = require("./wTMemberUpdateJob");
const wTMemberUpdateJobRequest_1 = require("./wTMemberUpdateJobRequest");
const wTMemberUpdateJobStatus_1 = require("./wTMemberUpdateJobStatus");
const wTMemberUpdateParams_1 = require("./wTMemberUpdateParams");
const wTMemberUpdatePreviewReport_1 = require("./wTMemberUpdatePreviewReport");
const wTMemberUpdateRevertRefusal_1 = require("./wTMemberUpdateRevertRefusal");
const wTMemberUpdateRevertRefusalReason_1 = require("./wTMemberUpdateRevertRefusalReason");
const wTMemberUpdateRevertResult_1 = require("./wTMemberUpdateRevertResult");
const wTMembershipTier_1 = require("./wTMembershipTier");
const wTMembershipTierCreationParams_1 = require("./wTMembershipTierCreationParams");
const wTMembershipTierId_1 = require("./wTMembershipTierId");
const wTMembershipTierUpdateParams_1 = require("./wTMembershipTierUpdateParams");
const wTMembershipTierWithMemberCount_1 = require("./wTMembershipTierWithMemberCount");
const wTMenu_1 = require("./wTMenu");
const wTMenuCategory_1 = require("./wTMenuCategory");
const wTMenuCreateParams_1 = require("./wTMenuCreateParams");
const wTMenuDietaryTag_1 = require("./wTMenuDietaryTag");
const wTMenuItem_1 = require("./wTMenuItem");
const wTMenuItemCreateParams_1 = require("./wTMenuItemCreateParams");
const wTMenuItemUpdateParams_1 = require("./wTMenuItemUpdateParams");
const wTMenuOption_1 = require("./wTMenuOption");
const wTMenuOptionGroup_1 = require("./wTMenuOptionGroup");
const wTMenuOptionGroupCreateParams_1 = require("./wTMenuOptionGroupCreateParams");
const wTMenuOptionGroupUpdateParams_1 = require("./wTMenuOptionGroupUpdateParams");
const wTMenuScheduleWindow_1 = require("./wTMenuScheduleWindow");
const wTMenuTaxCategory_1 = require("./wTMenuTaxCategory");
const wTMenuUpdateParams_1 = require("./wTMenuUpdateParams");
const wTMenuVenue_1 = require("./wTMenuVenue");
const wTMenuVenueType_1 = require("./wTMenuVenueType");
const wTMerchantCredit_1 = require("./wTMerchantCredit");
const wTMerchantCreditCreationParams_1 = require("./wTMerchantCreditCreationParams");
const wTMerchantURLCreate_1 = require("./wTMerchantURLCreate");
const wTMerchantURLPathRequest_1 = require("./wTMerchantURLPathRequest");
const wTMerchantURLUpdate_1 = require("./wTMerchantURLUpdate");
const wTMerchantUpdate_1 = require("./wTMerchantUpdate");
const wTMerchantUpdatePOSIntegration_1 = require("./wTMerchantUpdatePOSIntegration");
const wTMerchantUpdatePointsOfContact_1 = require("./wTMerchantUpdatePointsOfContact");
const wTMessageInstance_1 = require("./wTMessageInstance");
const wTMessageType_1 = require("./wTMessageType");
const wTNewsArticleCreateParams_1 = require("./wTNewsArticleCreateParams");
const wTNewsArticleUpdateParams_1 = require("./wTNewsArticleUpdateParams");
const wTOpenNow_1 = require("./wTOpenNow");
const wTOptInList_1 = require("./wTOptInList");
const wTOptInListCreationParams_1 = require("./wTOptInListCreationParams");
const wTOrder_1 = require("./wTOrder");
const wTOrderLineItem_1 = require("./wTOrderLineItem");
const wTOrderLineOption_1 = require("./wTOrderLineOption");
const wTOrderingSettings_1 = require("./wTOrderingSettings");
const wTOrderingSettingsUpdateParams_1 = require("./wTOrderingSettingsUpdateParams");
const wTOtpChannel_1 = require("./wTOtpChannel");
const wTPassBrandKit_1 = require("./wTPassBrandKit");
const wTPassStyleResponse_1 = require("./wTPassStyleResponse");
const wTPassStyleResponseApple_1 = require("./wTPassStyleResponseApple");
const wTPassStyleResponseGoogle_1 = require("./wTPassStyleResponseGoogle");
const wTPassStyleResponseProviders_1 = require("./wTPassStyleResponseProviders");
const wTPassStyleResponseProvidersApple_1 = require("./wTPassStyleResponseProvidersApple");
const wTPaymentDesign_1 = require("./wTPaymentDesign");
const wTPaymentDesignCreateParams_1 = require("./wTPaymentDesignCreateParams");
const wTPaymentDesignUpdateParams_1 = require("./wTPaymentDesignUpdateParams");
const wTPerformanceCreateParams_1 = require("./wTPerformanceCreateParams");
const wTPerformanceUpdateParams_1 = require("./wTPerformanceUpdateParams");
const wTPlanTier_1 = require("./wTPlanTier");
const wTPointsAdjustParams_1 = require("./wTPointsAdjustParams");
const wTPointsAdjustResult_1 = require("./wTPointsAdjustResult");
const wTPointsAwardParams_1 = require("./wTPointsAwardParams");
const wTPointsAwardResult_1 = require("./wTPointsAwardResult");
const wTPointsAwardUndoResult_1 = require("./wTPointsAwardUndoResult");
const wTPointsAwardUndoResultTierReverted_1 = require("./wTPointsAwardUndoResultTierReverted");
const wTPointsLedgerEntry_1 = require("./wTPointsLedgerEntry");
const wTPointsLedgerEntryType_1 = require("./wTPointsLedgerEntryType");
const wTPointsLedgerPage_1 = require("./wTPointsLedgerPage");
const wTPointsSettings_1 = require("./wTPointsSettings");
const wTPointsSettingsSaveParams_1 = require("./wTPointsSettingsSaveParams");
const wTPointsSkipReason_1 = require("./wTPointsSkipReason");
const wTPointsTierReverted_1 = require("./wTPointsTierReverted");
const wTPosMachine_1 = require("./wTPosMachine");
const wTPosMachineCreateParams_1 = require("./wTPosMachineCreateParams");
const wTPosMachineUpdateParams_1 = require("./wTPosMachineUpdateParams");
const wTPrivacyRequestChannel_1 = require("./wTPrivacyRequestChannel");
const wTPrizeGamePlacement_1 = require("./wTPrizeGamePlacement");
const wTPrizeGamePlayLimitPeriod_1 = require("./wTPrizeGamePlayLimitPeriod");
const wTPrizeGamePlayRequest_1 = require("./wTPrizeGamePlayRequest");
const wTPrizeGamePlayResult_1 = require("./wTPrizeGamePlayResult");
const wTPrizeGamePlayResultOutcome_1 = require("./wTPrizeGamePlayResultOutcome");
const wTPrizeGamePlayResultPrize_1 = require("./wTPrizeGamePlayResultPrize");
const wTPrizeGameState_1 = require("./wTPrizeGameState");
const wTPrizeGameStateEntry_1 = require("./wTPrizeGameStateEntry");
const wTPrizeGameTrigger_1 = require("./wTPrizeGameTrigger");
const wTPrizeGameType_1 = require("./wTPrizeGameType");
const wTPrizeItemRules_1 = require("./wTPrizeItemRules");
const wTPrizePromotion_1 = require("./wTPrizePromotion");
const wTPrizePromotionCreateParams_1 = require("./wTPrizePromotionCreateParams");
const wTPrizePromotionItem_1 = require("./wTPrizePromotionItem");
const wTPrizePromotionItemCreateParams_1 = require("./wTPrizePromotionItemCreateParams");
const wTPrizePromotionLargePoolStates_1 = require("./wTPrizePromotionLargePoolStates");
const wTPrizePromotionPrizeTier_1 = require("./wTPrizePromotionPrizeTier");
const wTPrizePromotionUpdateParams_1 = require("./wTPrizePromotionUpdateParams");
const wTProductCreateParams_1 = require("./wTProductCreateParams");
const wTProductUpdateParams_1 = require("./wTProductUpdateParams");
const wTPromoCodeCreateParams_1 = require("./wTPromoCodeCreateParams");
const wTPromoCodeUpdateParams_1 = require("./wTPromoCodeUpdateParams");
const wTPublicBranding_1 = require("./wTPublicBranding");
const wTPublicItemBranding_1 = require("./wTPublicItemBranding");
const wTPublicVanityPage_1 = require("./wTPublicVanityPage");
const wTPublicVanityPageMerchant_1 = require("./wTPublicVanityPageMerchant");
const wTQRCodeDesign_1 = require("./wTQRCodeDesign");
const wTQRCodeDesignCreateParams_1 = require("./wTQRCodeDesignCreateParams");
const wTQRCodeDesignUpdateParams_1 = require("./wTQRCodeDesignUpdateParams");
const wTQuickLink_1 = require("./wTQuickLink");
const wTQuickLinkCreateParams_1 = require("./wTQuickLinkCreateParams");
const wTQuickLinkLinkBookSectionID_1 = require("./wTQuickLinkLinkBookSectionID");
const wTQuickLinkSectionCreateParams_1 = require("./wTQuickLinkSectionCreateParams");
const wTQuickLinkSectionUpdateParams_1 = require("./wTQuickLinkSectionUpdateParams");
const wTQuickLinkUpdateParams_1 = require("./wTQuickLinkUpdateParams");
const wTQuietHoursStatus_1 = require("./wTQuietHoursStatus");
const wTRelatedItemAdminRef_1 = require("./wTRelatedItemAdminRef");
const wTRelatedItemRef_1 = require("./wTRelatedItemRef");
const wTRelatedItemSearchResult_1 = require("./wTRelatedItemSearchResult");
const wTRelatedItemSearchResults_1 = require("./wTRelatedItemSearchResults");
const wTRelatedItemSourceType_1 = require("./wTRelatedItemSourceType");
const wTRelatedItemStatus_1 = require("./wTRelatedItemStatus");
const wTRelatedItemType_1 = require("./wTRelatedItemType");
const wTRelatedItemUsage_1 = require("./wTRelatedItemUsage");
const wTRelatedItems_1 = require("./wTRelatedItems");
const wTRelatedItemsUpdate_1 = require("./wTRelatedItemsUpdate");
const wTRole_1 = require("./wTRole");
const wTRoomAmenity_1 = require("./wTRoomAmenity");
const wTRoomRateCreateParams_1 = require("./wTRoomRateCreateParams");
const wTRoomRateUpdateParams_1 = require("./wTRoomRateUpdateParams");
const wTRoomSizeUnit_1 = require("./wTRoomSizeUnit");
const wTSMSAcquirePhoneNumber_1 = require("./wTSMSAcquirePhoneNumber");
const wTSMSImportOptInListSubscribers_1 = require("./wTSMSImportOptInListSubscribers");
const wTSMSImportedListCreate_1 = require("./wTSMSImportedListCreate");
const wTSMSOptInListSourceCreate_1 = require("./wTSMSOptInListSourceCreate");
const wTSMSUpdatePhoneNumberConfig_1 = require("./wTSMSUpdatePhoneNumberConfig");
const wTSegmentAdvisory_1 = require("./wTSegmentAdvisory");
const wTSegmentAdvisoryRecommend_1 = require("./wTSegmentAdvisoryRecommend");
const wTSegmentEstimate_1 = require("./wTSegmentEstimate");
const wTSegmentEstimateEncoding_1 = require("./wTSegmentEstimateEncoding");
const wTSegmentEstimateRequest_1 = require("./wTSegmentEstimateRequest");
const wTSendFreeze_1 = require("./wTSendFreeze");
const wTSendFreezeStatus_1 = require("./wTSendFreezeStatus");
const wTServiceCreateParams_1 = require("./wTServiceCreateParams");
const wTServiceUpdateParams_1 = require("./wTServiceUpdateParams");
const wTSettingsSetPassword_1 = require("./wTSettingsSetPassword");
const wTShareActivityReport_1 = require("./wTShareActivityReport");
const wTShareActivityRow_1 = require("./wTShareActivityRow");
const wTSmsCreditGrant_1 = require("./wTSmsCreditGrant");
const wTSmsCreditGrantCreate_1 = require("./wTSmsCreditGrantCreate");
const wTSmsCreditOverdraftUpdate_1 = require("./wTSmsCreditOverdraftUpdate");
const wTSmsCreditSummary_1 = require("./wTSmsCreditSummary");
const wTSmsSubscriberCreateParams_1 = require("./wTSmsSubscriberCreateParams");
const wTSmsSubscriberCreateParamsWalletUI_1 = require("./wTSmsSubscriberCreateParamsWalletUI");
const wTSmsSubscriberUpdateParams_1 = require("./wTSmsSubscriberUpdateParams");
const wTStaticVoucher_1 = require("./wTStaticVoucher");
const wTStaticVoucherCampaign_1 = require("./wTStaticVoucherCampaign");
const wTStaticVoucherCampaignPreviewMessagesByPage_1 = require("./wTStaticVoucherCampaignPreviewMessagesByPage");
const wTStaticVoucherCreateParams_1 = require("./wTStaticVoucherCreateParams");
const wTStaticVoucherUpdateParams_1 = require("./wTStaticVoucherUpdateParams");
const wTSystemApprovePhoneNumber_1 = require("./wTSystemApprovePhoneNumber");
const wTSystemRoleCreate_1 = require("./wTSystemRoleCreate");
const wTTCPAFilter_1 = require("./wTTCPAFilter");
const wTTCPAOpt_1 = require("./wTTCPAOpt");
const wTTCPAOptListID_1 = require("./wTTCPAOptListID");
const wTTCPAOptSourceID_1 = require("./wTTCPAOptSourceID");
const wTTCPAPrivacyRequest_1 = require("./wTTCPAPrivacyRequest");
const wTTCPAPrivacyRequestForMerchant_1 = require("./wTTCPAPrivacyRequestForMerchant");
const wTTCPAPrivacyRequestForMerchantMerchantID_1 = require("./wTTCPAPrivacyRequestForMerchantMerchantID");
const wTTCPAPrivacyRequestResult_1 = require("./wTTCPAPrivacyRequestResult");
const wTTicket_1 = require("./wTTicket");
const wTTicketCreateParams_1 = require("./wTTicketCreateParams");
const wTTicketImportStarted_1 = require("./wTTicketImportStarted");
const wTTicketReachStats_1 = require("./wTTicketReachStats");
const wTTicketUpdateParams_1 = require("./wTTicketUpdateParams");
const wTTierThresholdApplyResult_1 = require("./wTTierThresholdApplyResult");
const wTTierThresholdDirection_1 = require("./wTTierThresholdDirection");
const wTTierThresholdParams_1 = require("./wTTierThresholdParams");
const wTTierThresholdPreview_1 = require("./wTTierThresholdPreview");
const wTTierThresholdUndoParams_1 = require("./wTTierThresholdUndoParams");
const wTTierThresholdUndoResult_1 = require("./wTTierThresholdUndoResult");
const wTTierThresholdVersion_1 = require("./wTTierThresholdVersion");
const wTTierThresholdVersionKind_1 = require("./wTTierThresholdVersionKind");
const wTTrafficClass_1 = require("./wTTrafficClass");
const wTTwilioRequestAuthyCode_1 = require("./wTTwilioRequestAuthyCode");
const wTTwilioVerifyAuthyCode_1 = require("./wTTwilioVerifyAuthyCode");
const wTTwilioVerifyAuthyCodeResponse_1 = require("./wTTwilioVerifyAuthyCodeResponse");
const wTTwoFactorCode_1 = require("./wTTwoFactorCode");
const wTTwoFactorDisable_1 = require("./wTTwoFactorDisable");
const wTTwoFactorRecoveryCodes_1 = require("./wTTwoFactorRecoveryCodes");
const wTTwoFactorSetup_1 = require("./wTTwoFactorSetup");
const wTTwoFactorSetupRequest_1 = require("./wTTwoFactorSetupRequest");
const wTTwoFactorStatus_1 = require("./wTTwoFactorStatus");
const wTVenueAgeLimit_1 = require("./wTVenueAgeLimit");
const wTVideoCreateParams_1 = require("./wTVideoCreateParams");
const wTVideoOrientation_1 = require("./wTVideoOrientation");
const wTVideoPlaybackSource_1 = require("./wTVideoPlaybackSource");
const wTVideoPlaybackSourceType_1 = require("./wTVideoPlaybackSourceType");
const wTVideoStatus_1 = require("./wTVideoStatus");
const wTVideoUpdateParams_1 = require("./wTVideoUpdateParams");
const wTVideoUploadProvision_1 = require("./wTVideoUploadProvision");
const wTVideoUploadProvisionParams_1 = require("./wTVideoUploadProvisionParams");
const wTVideoUploadProvisionProvider_1 = require("./wTVideoUploadProvisionProvider");
const wTVirtualBusinessCardCreateParams_1 = require("./wTVirtualBusinessCardCreateParams");
const wTVirtualBusinessCardUpdateParams_1 = require("./wTVirtualBusinessCardUpdateParams");
const wTWalletConfigurationSaveWalletRecord_1 = require("./wTWalletConfigurationSaveWalletRecord");
const wTWalletConfigurationSaveWalletRecordApplePassStyle_1 = require("./wTWalletConfigurationSaveWalletRecordApplePassStyle");
const wTWalletConfigurationSaveWalletRecordDonationLabel_1 = require("./wTWalletConfigurationSaveWalletRecordDonationLabel");
const wTWalletConfigurationSaveWalletRecordGooglePassStyle_1 = require("./wTWalletConfigurationSaveWalletRecordGooglePassStyle");
const wTWalletConfigurationSaveWalletRecordPassBrandKit_1 = require("./wTWalletConfigurationSaveWalletRecordPassBrandKit");
const wTWalletConfigurationSaveWalletRecordSmsOptInSourceID_1 = require("./wTWalletConfigurationSaveWalletRecordSmsOptInSourceID");
const wTWalletCornerStyle_1 = require("./wTWalletCornerStyle");
const wTWalletHeaderStyle_1 = require("./wTWalletHeaderStyle");
const wTWalletItemRedemption_1 = require("./wTWalletItemRedemption");
const wTWalletMenuSectionColors_1 = require("./wTWalletMenuSectionColors");
const wTWalletMenuStyle_1 = require("./wTWalletMenuStyle");
const wTWalletObjectPrefixCounts_1 = require("./wTWalletObjectPrefixCounts");
const wTWalletOrdering_1 = require("./wTWalletOrdering");
const wTWalletPageView_1 = require("./wTWalletPageView");
const wTWalletPageViewCount_1 = require("./wTWalletPageViewCount");
const wTWalletPageViewGeoPoint_1 = require("./wTWalletPageViewGeoPoint");
const wTWalletPassProvider_1 = require("./wTWalletPassProvider");
const wTWalletSectionAccess_1 = require("./wTWalletSectionAccess");
const wTWalletSectionTopItem_1 = require("./wTWalletSectionTopItem");
const wTWalletSectionViews_1 = require("./wTWalletSectionViews");
const wTWebsiteWidget_1 = require("./wTWebsiteWidget");
const wTWebsiteWidgetEmbedders_1 = require("./wTWebsiteWidgetEmbedders");
const wTWebsiteWidgetOriginsUpdate_1 = require("./wTWebsiteWidgetOriginsUpdate");
const wTWhatsAppInboundWebhook_1 = require("./wTWhatsAppInboundWebhook");
const wTWhatsAppStatusCallback_1 = require("./wTWhatsAppStatusCallback");
const walletConfiguration_1 = require("./walletConfiguration");
const walletPageView_1 = require("./walletPageView");
const webpage_1 = require("./webpage");
const whatsNewArticle_1 = require("./whatsNewArticle");
const whatsNewStage_1 = require("./whatsNewStage");
let primitives = [
    "string",
    "boolean",
    "double",
    "integer",
    "long",
    "float",
    "number",
    "any"
];
let enumsMap = {
    "BusinessClassification": businessClassification_1.BusinessClassification,
    "BusinessClassificationGovernment": businessClassificationGovernment_1.BusinessClassificationGovernment,
    "BusinessClassificationNonProfit": businessClassificationNonProfit_1.BusinessClassificationNonProfit,
    "BusinessClassificationPrivate": businessClassificationPrivate_1.BusinessClassificationPrivate,
    "BusinessClassificationPublic": businessClassificationPublic_1.BusinessClassificationPublic,
    "BusinessIndustry": businessIndustry_1.BusinessIndustry,
    "BusinessIndustryGOVERNMENT": businessIndustryGOVERNMENT_1.BusinessIndustryGOVERNMENT,
    "BusinessIndustryNOTFORPROFIT": businessIndustryNOTFORPROFIT_1.BusinessIndustryNOTFORPROFIT,
    "BusinessRegionsOfOperation": businessRegionsOfOperation_1.BusinessRegionsOfOperation,
    "BusinessRegistrationIdentifier": businessRegistrationIdentifier_1.BusinessRegistrationIdentifier,
    "BusinessStockExchanges": businessStockExchanges_1.BusinessStockExchanges,
    "BusinessType": businessType_1.BusinessType,
    "BusinessTypeNonProfit": businessTypeNonProfit_1.BusinessTypeNonProfit,
    "BusinessTypeSoleProprietorship": businessTypeSoleProprietorship_1.BusinessTypeSoleProprietorship,
    "ChatCompletionMessage.RoleEnum": chatCompletionMessage_1.ChatCompletionMessage.RoleEnum,
    "ChatCompletionMessageToolCall.TypeEnum": chatCompletionMessageToolCall_1.ChatCompletionMessageToolCall.TypeEnum,
    "JobPosition": jobPosition_1.JobPosition,
    "LoginStatus200Response.StatusEnum": loginStatus200Response_1.LoginStatus200Response.StatusEnum,
    "PaginationRequestWithSortOptions.SortKeyEnum": paginationRequestWithSortOptions_1.PaginationRequestWithSortOptions.SortKeyEnum,
    "PortalPage": portalPage_1.PortalPage,
    "ProfileStatuses": profileStatuses_1.ProfileStatuses,
    "SortDirection": sortDirection_1.SortDirection,
    "TicketSortKeys": ticketSortKeys_1.TicketSortKeys,
    "TrustBundleStatuses": trustBundleStatuses_1.TrustBundleStatuses,
    "WTAuthenticationCheckSessionTokenStatusResponse.StatusEnum": wTAuthenticationCheckSessionTokenStatusResponse_1.WTAuthenticationCheckSessionTokenStatusResponse.StatusEnum,
    "WTGuestCreatePaymentIntentResponse.ChargeModelEnum": wTGuestCreatePaymentIntentResponse_1.WTGuestCreatePaymentIntentResponse.ChargeModelEnum,
    "WTPointsSkipReason": wTPointsSkipReason_1.WTPointsSkipReason,
};
let typeMap = {
    "A2PApplicationSubmission": a2PApplicationSubmission_1.A2PApplicationSubmission,
    "A2PBillingConsent": a2PBillingConsent_1.A2PBillingConsent,
    "A2PGovernmentSubmission": a2PGovernmentSubmission_1.A2PGovernmentSubmission,
    "A2PNonProfitSubmission": a2PNonProfitSubmission_1.A2PNonProfitSubmission,
    "A2PPublicSubmission": a2PPublicSubmission_1.A2PPublicSubmission,
    "A2PSoleProprietorSubmission": a2PSoleProprietorSubmission_1.A2PSoleProprietorSubmission,
    "A2PStandardSubmission": a2PStandardSubmission_1.A2PStandardSubmission,
    "AdvertisementCredit": advertisementCredit_1.AdvertisementCredit,
    "AdvertisementCreditBroadcast": advertisementCreditBroadcast_1.AdvertisementCreditBroadcast,
    "AdvertisementCreditScan": advertisementCreditScan_1.AdvertisementCreditScan,
    "Amenity": amenity_1.Amenity,
    "AmenityAccess": amenityAccess_1.AmenityAccess,
    "AmenityActionType": amenityActionType_1.AmenityActionType,
    "AmenityBadge": amenityBadge_1.AmenityBadge,
    "AmenityHours": amenityHours_1.AmenityHours,
    "AmenityId": amenityId_1.AmenityId,
    "AmenityOpenNow": amenityOpenNow_1.AmenityOpenNow,
    "Announcement": announcement_1.Announcement,
    "ApplicableTerminals": applicableTerminals_1.ApplicableTerminals,
    "Assistant": assistant_1.Assistant,
    "AuthError": authError_1.AuthError,
    "AvailablePhoneNumbersRequest": availablePhoneNumbersRequest_1.AvailablePhoneNumbersRequest,
    "BrowserDetails": browserDetails_1.BrowserDetails,
    "CSPViolationSummaryRow": cSPViolationSummaryRow_1.CSPViolationSummaryRow,
    "ChatCompletionAudio": chatCompletionAudio_1.ChatCompletionAudio,
    "ChatCompletionMessage": chatCompletionMessage_1.ChatCompletionMessage,
    "ChatCompletionMessageAudio": chatCompletionMessageAudio_1.ChatCompletionMessageAudio,
    "ChatCompletionMessageFunctionCall": chatCompletionMessageFunctionCall_1.ChatCompletionMessageFunctionCall,
    "ChatCompletionMessageToolCall": chatCompletionMessageToolCall_1.ChatCompletionMessageToolCall,
    "ChatCompletionMessageToolCallFunction": chatCompletionMessageToolCallFunction_1.ChatCompletionMessageToolCallFunction,
    "ClaimTicketRequest": claimTicketRequest_1.ClaimTicketRequest,
    "ContentStatus": contentStatus_1.ContentStatus,
    "CreateFile200Response": createFile200Response_1.CreateFile200Response,
    "CreateRunOnThreadRequest": createRunOnThreadRequest_1.CreateRunOnThreadRequest,
    "CreateStaticVoucherCampaign": createStaticVoucherCampaign_1.CreateStaticVoucherCampaign,
    "CreateStaticVoucherCampaignWithVoucherWithCSV": createStaticVoucherCampaignWithVoucherWithCSV_1.CreateStaticVoucherCampaignWithVoucherWithCSV,
    "Dining": dining_1.Dining,
    "DiningDressCode": diningDressCode_1.DiningDressCode,
    "Document": document_1.Document,
    "DuplicateRowFound": duplicateRowFound_1.DuplicateRowFound,
    "DynamicVoucher": dynamicVoucher_1.DynamicVoucher,
    "DynamicVoucherBroadcast": dynamicVoucherBroadcast_1.DynamicVoucherBroadcast,
    "DynamicVoucherBroadcastListType": dynamicVoucherBroadcastListType_1.DynamicVoucherBroadcastListType,
    "DynamicVoucherTemporalDecreaseFrequencyType": dynamicVoucherTemporalDecreaseFrequencyType_1.DynamicVoucherTemporalDecreaseFrequencyType,
    "EmailSubscriber": emailSubscriber_1.EmailSubscriber,
    "Employee": employee_1.Employee,
    "EmployeeAPIKey": employeeAPIKey_1.EmployeeAPIKey,
    "EmployeeActivityLog": employeeActivityLog_1.EmployeeActivityLog,
    "EmployeeAlert": employeeAlert_1.EmployeeAlert,
    "EmployeeChromeTheme": employeeChromeTheme_1.EmployeeChromeTheme,
    "EmployeeScheduleStartDay": employeeScheduleStartDay_1.EmployeeScheduleStartDay,
    "EmployeeScheduleStartHour": employeeScheduleStartHour_1.EmployeeScheduleStartHour,
    "EmployeeScheduleStartMeridiem": employeeScheduleStartMeridiem_1.EmployeeScheduleStartMeridiem,
    "EmployeeScheduleStartMinute": employeeScheduleStartMinute_1.EmployeeScheduleStartMinute,
    "EntityTooLarge": entityTooLarge_1.EntityTooLarge,
    "ExportDataFile": exportDataFile_1.ExportDataFile,
    "FalsumError": falsumError_1.FalsumError,
    "FalsumField": falsumField_1.FalsumField,
    "Feature": feature_1.Feature,
    "FetchAdvertisementCreditScansFromListRequest": fetchAdvertisementCreditScansFromListRequest_1.FetchAdvertisementCreditScansFromListRequest,
    "FetchAllCountries200ResponseInner": fetchAllCountries200ResponseInner_1.FetchAllCountries200ResponseInner,
    "FetchAllLedgerTransactions200Response": fetchAllLedgerTransactions200Response_1.FetchAllLedgerTransactions200Response,
    "FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner": fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner_1.FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner,
    "FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType": fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType_1.FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType,
    "FetchCustomerTicketsWithTokenRequest": fetchCustomerTicketsWithTokenRequest_1.FetchCustomerTicketsWithTokenRequest,
    "FetchImportedListRecipientsByPage200Response": fetchImportedListRecipientsByPage200Response_1.FetchImportedListRecipientsByPage200Response,
    "FetchInboundSMSByPage200Response": fetchInboundSMSByPage200Response_1.FetchInboundSMSByPage200Response,
    "FetchIndustry200Response": fetchIndustry200Response_1.FetchIndustry200Response,
    "FetchIndustry200ResponseAnyOf": fetchIndustry200ResponseAnyOf_1.FetchIndustry200ResponseAnyOf,
    "FetchIndustry200ResponseAnyOf1": fetchIndustry200ResponseAnyOf1_1.FetchIndustry200ResponseAnyOf1,
    "FetchMembersCount200Response": fetchMembersCount200Response_1.FetchMembersCount200Response,
    "FetchMerchantURLRequestsPaged200Response": fetchMerchantURLRequestsPaged200Response_1.FetchMerchantURLRequestsPaged200Response,
    "FetchOptInListSubscribersByPage200Response": fetchOptInListSubscribersByPage200Response_1.FetchOptInListSubscribersByPage200Response,
    "FetchOutboundSMSByPage200Response": fetchOutboundSMSByPage200Response_1.FetchOutboundSMSByPage200Response,
    "FetchPerformanceTicketsPage200Response": fetchPerformanceTicketsPage200Response_1.FetchPerformanceTicketsPage200Response,
    "FetchStaticVouchersPage200Response": fetchStaticVouchersPage200Response_1.FetchStaticVouchersPage200Response,
    "ForbiddenRequest": forbiddenRequest_1.ForbiddenRequest,
    "ForeignKeyDoesNotExist": foreignKeyDoesNotExist_1.ForeignKeyDoesNotExist,
    "Gaming": gaming_1.Gaming,
    "GamingAgeLimit": gamingAgeLimit_1.GamingAgeLimit,
    "HelpDeskRequest": helpDeskRequest_1.HelpDeskRequest,
    "ImageGrid": imageGrid_1.ImageGrid,
    "ImportTicketsFromFile409Response": importTicketsFromFile409Response_1.ImportTicketsFromFile409Response,
    "ImportTicketsRequest": importTicketsRequest_1.ImportTicketsRequest,
    "ImportedList": importedList_1.ImportedList,
    "ImportedListRecipient": importedListRecipient_1.ImportedListRecipient,
    "InboundSMS": inboundSMS_1.InboundSMS,
    "InternalServerError500": internalServerError500_1.InternalServerError500,
    "LedgerEntry": ledgerEntry_1.LedgerEntry,
    "LedgerEntryParentObjectID": ledgerEntryParentObjectID_1.LedgerEntryParentObjectID,
    "LedgerEntryTransactionType": ledgerEntryTransactionType_1.LedgerEntryTransactionType,
    "LinkBook": linkBook_1.LinkBook,
    "LinkBookSection": linkBookSection_1.LinkBookSection,
    "LoginStatus200Response": loginStatus200Response_1.LoginStatus200Response,
    "Lounge": lounge_1.Lounge,
    "MSAnalyticsMemberCountPartitionedByDate": mSAnalyticsMemberCountPartitionedByDate_1.MSAnalyticsMemberCountPartitionedByDate,
    "MSAnalyticsMemberPointsRedeemedPartitionedByDate": mSAnalyticsMemberPointsRedeemedPartitionedByDate_1.MSAnalyticsMemberPointsRedeemedPartitionedByDate,
    "MSAnalyticsMemberPointsRefundedPartitionedByDate": mSAnalyticsMemberPointsRefundedPartitionedByDate_1.MSAnalyticsMemberPointsRefundedPartitionedByDate,
    "MSAnalyticsMembershipTierAmountRedeemedPartitionedByDate": mSAnalyticsMembershipTierAmountRedeemedPartitionedByDate_1.MSAnalyticsMembershipTierAmountRedeemedPartitionedByDate,
    "MSAnalyticsMembershipTierAmountRefundedPartitionedByDate": mSAnalyticsMembershipTierAmountRefundedPartitionedByDate_1.MSAnalyticsMembershipTierAmountRefundedPartitionedByDate,
    "MSMemberHistory": mSMemberHistory_1.MSMemberHistory,
    "MSMemberHistoryPagination": mSMemberHistoryPagination_1.MSMemberHistoryPagination,
    "MSMemberRedemption": mSMemberRedemption_1.MSMemberRedemption,
    "MSMemberRedemptionPagination": mSMemberRedemptionPagination_1.MSMemberRedemptionPagination,
    "MSMemberRedemptionRegisterID": mSMemberRedemptionRegisterID_1.MSMemberRedemptionRegisterID,
    "MSMemberRedemptionTransactionType": mSMemberRedemptionTransactionType_1.MSMemberRedemptionTransactionType,
    "MSMembershipTierHistory": mSMembershipTierHistory_1.MSMembershipTierHistory,
    "MSMembershipTierHistoryPagination": mSMembershipTierHistoryPagination_1.MSMembershipTierHistoryPagination,
    "MSMembershipTierRedemption": mSMembershipTierRedemption_1.MSMembershipTierRedemption,
    "MSMembershipTierRedemptionPagination": mSMembershipTierRedemptionPagination_1.MSMembershipTierRedemptionPagination,
    "MSMerchantCreditHistory": mSMerchantCreditHistory_1.MSMerchantCreditHistory,
    "MSMerchantCreditHistoryPagination": mSMerchantCreditHistoryPagination_1.MSMerchantCreditHistoryPagination,
    "MSMerchantCreditRedemption": mSMerchantCreditRedemption_1.MSMerchantCreditRedemption,
    "MSMerchantCreditRedemptionPagination": mSMerchantCreditRedemptionPagination_1.MSMerchantCreditRedemptionPagination,
    "MediaFile": mediaFile_1.MediaFile,
    "Member": member_1.Member,
    "MemberSearch": memberSearch_1.MemberSearch,
    "MemberSearchSearchKey": memberSearchSearchKey_1.MemberSearchSearchKey,
    "MemberSearchSortKey": memberSearchSortKey_1.MemberSearchSortKey,
    "Merchant": merchant_1.Merchant,
    "MerchantCreditSearch": merchantCreditSearch_1.MerchantCreditSearch,
    "MerchantNotInitialized": merchantNotInitialized_1.MerchantNotInitialized,
    "MerchantTermsDocumentType": merchantTermsDocumentType_1.MerchantTermsDocumentType,
    "MerchantURL": merchantURL_1.MerchantURL,
    "Message": message_1.Message,
    "ModuleError": moduleError_1.ModuleError,
    "NewsArticle": newsArticle_1.NewsArticle,
    "NotFound": notFound_1.NotFound,
    "OAIAssistantUpdateParams": oAIAssistantUpdateParams_1.OAIAssistantUpdateParams,
    "OAIAssistantUpdateParamsCreateParams": oAIAssistantUpdateParamsCreateParams_1.OAIAssistantUpdateParamsCreateParams,
    "OptInList": optInList_1.OptInList,
    "OptInListSource": optInListSource_1.OptInListSource,
    "OptInListSubscriber": optInListSubscriber_1.OptInListSubscriber,
    "OptInListSubscriberOptInSourceID": optInListSubscriberOptInSourceID_1.OptInListSubscriberOptInSourceID,
    "Order": order_1.Order,
    "OrderStatus": orderStatus_1.OrderStatus,
    "OutboundSMS": outboundSMS_1.OutboundSMS,
    "OutboundSMSPaymentObjectBroadcastID": outboundSMSPaymentObjectBroadcastID_1.OutboundSMSPaymentObjectBroadcastID,
    "OutboundSMSStatus": outboundSMSStatus_1.OutboundSMSStatus,
    "PaginatedWTMembers": paginatedWTMembers_1.PaginatedWTMembers,
    "PaginatedWTMerchantCredits": paginatedWTMerchantCredits_1.PaginatedWTMerchantCredits,
    "PaginationRequestWithIDAndWithoutSortOptions": paginationRequestWithIDAndWithoutSortOptions_1.PaginationRequestWithIDAndWithoutSortOptions,
    "PaginationRequestWithSortOptions": paginationRequestWithSortOptions_1.PaginationRequestWithSortOptions,
    "PaginationRequestWithSortOptionsSortOrder": paginationRequestWithSortOptionsSortOrder_1.PaginationRequestWithSortOptionsSortOrder,
    "PaymentDesign": paymentDesign_1.PaymentDesign,
    "Performance": performance_1.Performance,
    "PhoneNumber": phoneNumber_1.PhoneNumber,
    "PhoneNumberCapabilities": phoneNumberCapabilities_1.PhoneNumberCapabilities,
    "PickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile": pickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile_1.PickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile,
    "PickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition": pickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition_1.PickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition,
    "PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive": pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive_1.PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive,
    "PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID": pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID_1.PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID,
    "PickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID": pickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID_1.PickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID,
    "PickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId": pickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId_1.PickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId,
    "PickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier": pickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier_1.PickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier,
    "PickMSMemberExcludeKeyofMSMemberMemberIdentifier": pickMSMemberExcludeKeyofMSMemberMemberIdentifier_1.PickMSMemberExcludeKeyofMSMemberMemberIdentifier,
    "PickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier": pickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier_1.PickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier,
    "PickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier": pickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier_1.PickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier,
    "PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey": pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey_1.PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey,
    "PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder": pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder_1.PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder,
    "PickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded": pickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded_1.PickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded,
    "PickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID": pickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID_1.PickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID,
    "PickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId": pickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId_1.PickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId,
    "PickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId": pickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId_1.PickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId,
    "PickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs": pickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs_1.PickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs,
    "PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount": pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount_1.PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount,
    "PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID": pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID_1.PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID,
    "PickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId": pickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId_1.PickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId,
    "PickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId": pickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId_1.PickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId,
    "PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone": pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone_1.PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone,
    "PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID": pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID_1.PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID,
    "PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus": pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus_1.PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus,
    "PickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID": pickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID_1.PickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID,
    "PickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt": pickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt_1.PickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt,
    "PickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId": pickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId_1.PickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId,
    "PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate": pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate_1.PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate,
    "PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType": pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType_1.PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType,
    "PickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType": pickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType_1.PickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType,
    "PickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym": pickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym_1.PickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym,
    "PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId": pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId_1.PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId,
    "PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType": pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType_1.PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType,
    "PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt": pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt_1.PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt,
    "PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID": pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID_1.PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID,
    "PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType": pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType_1.PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType,
    "PickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId": pickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId_1.PickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail": pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail_1.PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay": pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay_1.PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour": pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour_1.PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem": pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem_1.PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute": pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute_1.PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute,
    "PickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber": pickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber_1.PickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber,
    "PickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID": pickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID_1.PickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID,
    "PickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId": pickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId_1.PickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId,
    "PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID": pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID_1.PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID,
    "PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus": pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus_1.PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus,
    "PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix": pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix_1.PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix,
    "PickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId": pickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId_1.PickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId,
    "PickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime": pickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime_1.PickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime,
    "PickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID": pickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID_1.PickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID,
    "Plan": plan_1.Plan,
    "PresignedPost": presignedPost_1.PresignedPost,
    "PresignedPostFields": presignedPostFields_1.PresignedPostFields,
    "Product": product_1.Product,
    "ProductKey": productKey_1.ProductKey,
    "ProductTaxBehavior": productTaxBehavior_1.ProductTaxBehavior,
    "ProductUpdateEntry": productUpdateEntry_1.ProductUpdateEntry,
    "ProductUpdateIngestAck": productUpdateIngestAck_1.ProductUpdateIngestAck,
    "ProductUpdateIngestBody": productUpdateIngestBody_1.ProductUpdateIngestBody,
    "ProductUpdateType": productUpdateType_1.ProductUpdateType,
    "PromoCode": promoCode_1.PromoCode,
    "QRCodeDesign": qRCodeDesign_1.QRCodeDesign,
    "ReachPerformanceStats": reachPerformanceStats_1.ReachPerformanceStats,
    "Request": request_1.Request,
    "Response": response_1.Response,
    "Role": role_1.Role,
    "RoleAuditLog": roleAuditLog_1.RoleAuditLog,
    "RoomRate": roomRate_1.RoomRate,
    "RoomRateRoomSizeUnit": roomRateRoomSizeUnit_1.RoomRateRoomSizeUnit,
    "SSImportedListRecipientCreateParams": sSImportedListRecipientCreateParams_1.SSImportedListRecipientCreateParams,
    "SSOptInSource": sSOptInSource_1.SSOptInSource,
    "SSOutboundStatuses": sSOutboundStatuses_1.SSOutboundStatuses,
    "SaveMerchantCreditPaymentDesignRequest": saveMerchantCreditPaymentDesignRequest_1.SaveMerchantCreditPaymentDesignRequest,
    "SaveTicketSettingsRequest": saveTicketSettingsRequest_1.SaveTicketSettingsRequest,
    "SeatCount": seatCount_1.SeatCount,
    "Service": service_1.Service,
    "SetDefaultPaymentMethodRequest": setDefaultPaymentMethodRequest_1.SetDefaultPaymentMethodRequest,
    "SimpleSMSBroadcast": simpleSMSBroadcast_1.SimpleSMSBroadcast,
    "SmsSubscriber": smsSubscriber_1.SmsSubscriber,
    "StaticVoucher": staticVoucher_1.StaticVoucher,
    "StaticVoucherCampaign": staticVoucherCampaign_1.StaticVoucherCampaign,
    "StaticVoucherCampaignBroadcast": staticVoucherCampaignBroadcast_1.StaticVoucherCampaignBroadcast,
    "StaticVoucherCampaignBroadcastBroadcastStatus": staticVoucherCampaignBroadcastBroadcastStatus_1.StaticVoucherCampaignBroadcastBroadcastStatus,
    "StaticVoucherCampaignBroadcastPaymentObjectPrefix": staticVoucherCampaignBroadcastPaymentObjectPrefix_1.StaticVoucherCampaignBroadcastPaymentObjectPrefix,
    "StaticVoucherCampaignUpdate": staticVoucherCampaignUpdate_1.StaticVoucherCampaignUpdate,
    "StaticVoucherCampaignValueType": staticVoucherCampaignValueType_1.StaticVoucherCampaignValueType,
    "StaticVoucherId": staticVoucherId_1.StaticVoucherId,
    "Status": status_1.Status,
    "SubscriptionFeature": subscriptionFeature_1.SubscriptionFeature,
    "SubscriptionPlan": subscriptionPlan_1.SubscriptionPlan,
    "SubscriptionPlanAnnual": subscriptionPlanAnnual_1.SubscriptionPlanAnnual,
    "SubscriptionProduct": subscriptionProduct_1.SubscriptionProduct,
    "SubscriptionProductValueBasis": subscriptionProductValueBasis_1.SubscriptionProductValueBasis,
    "Tcpa": tcpa_1.Tcpa,
    "Thread": thread_1.Thread,
    "Ticket": ticket_1.Ticket,
    "TrafficClass": trafficClass_1.TrafficClass,
    "UpdateChromeThemePreferenceRequest": updateChromeThemePreferenceRequest_1.UpdateChromeThemePreferenceRequest,
    "UpdateChromeThemePreferenceRequestChromeTheme": updateChromeThemePreferenceRequestChromeTheme_1.UpdateChromeThemePreferenceRequestChromeTheme,
    "UpdateEmailNotificationPreferenceRequest": updateEmailNotificationPreferenceRequest_1.UpdateEmailNotificationPreferenceRequest,
    "UpdatePageTipsPreferenceRequest": updatePageTipsPreferenceRequest_1.UpdatePageTipsPreferenceRequest,
    "UpdateStaticVoucherCampaignWithVoucher": updateStaticVoucherCampaignWithVoucher_1.UpdateStaticVoucherCampaignWithVoucher,
    "VSCampaignGeneratedMessage": vSCampaignGeneratedMessage_1.VSCampaignGeneratedMessage,
    "VSCampaignGeneratedMessagePagination": vSCampaignGeneratedMessagePagination_1.VSCampaignGeneratedMessagePagination,
    "VSDynamicVoucherStatus": vSDynamicVoucherStatus_1.VSDynamicVoucherStatus,
    "VectorStore": vectorStore_1.VectorStore,
    "Video": video_1.Video,
    "VideoProvider": videoProvider_1.VideoProvider,
    "VirtualBusinessCard": virtualBusinessCard_1.VirtualBusinessCard,
    "WTA2PApplicationUpdateParams": wTA2PApplicationUpdateParams_1.WTA2PApplicationUpdateParams,
    "WTAdvertisementCredit": wTAdvertisementCredit_1.WTAdvertisementCredit,
    "WTAdvertisementCreditCreateParams": wTAdvertisementCreditCreateParams_1.WTAdvertisementCreditCreateParams,
    "WTAdvertisementCreditScan": wTAdvertisementCreditScan_1.WTAdvertisementCreditScan,
    "WTAdvertisementCreditUpdateParams": wTAdvertisementCreditUpdateParams_1.WTAdvertisementCreditUpdateParams,
    "WTAgeRestriction": wTAgeRestriction_1.WTAgeRestriction,
    "WTAmenityAccess": wTAmenityAccess_1.WTAmenityAccess,
    "WTAmenityCreateParams": wTAmenityCreateParams_1.WTAmenityCreateParams,
    "WTAmenityUpdateParams": wTAmenityUpdateParams_1.WTAmenityUpdateParams,
    "WTAndroidKeystoreResponse": wTAndroidKeystoreResponse_1.WTAndroidKeystoreResponse,
    "WTApplePassStyle": wTApplePassStyle_1.WTApplePassStyle,
    "WTAuthenticationCheckSessionTokenStatusResponse": wTAuthenticationCheckSessionTokenStatusResponse_1.WTAuthenticationCheckSessionTokenStatusResponse,
    "WTAuthenticationForgotPassword": wTAuthenticationForgotPassword_1.WTAuthenticationForgotPassword,
    "WTAuthenticationLoginRequest": wTAuthenticationLoginRequest_1.WTAuthenticationLoginRequest,
    "WTAuthenticationLoginResponse": wTAuthenticationLoginResponse_1.WTAuthenticationLoginResponse,
    "WTAuthenticationLoginSecondFactorRequest": wTAuthenticationLoginSecondFactorRequest_1.WTAuthenticationLoginSecondFactorRequest,
    "WTAuthenticationRegister": wTAuthenticationRegister_1.WTAuthenticationRegister,
    "WTAuthenticationRequestResetPassword": wTAuthenticationRequestResetPassword_1.WTAuthenticationRequestResetPassword,
    "WTAuthenticationResendVerification": wTAuthenticationResendVerification_1.WTAuthenticationResendVerification,
    "WTAuthenticationResetPassword": wTAuthenticationResetPassword_1.WTAuthenticationResetPassword,
    "WTAuthenticationSSOLoginForDiscourse": wTAuthenticationSSOLoginForDiscourse_1.WTAuthenticationSSOLoginForDiscourse,
    "WTAuthenticationVerifyEmail": wTAuthenticationVerifyEmail_1.WTAuthenticationVerifyEmail,
    "WTAutoResponder": wTAutoResponder_1.WTAutoResponder,
    "WTAutoResponderCreateParams": wTAutoResponderCreateParams_1.WTAutoResponderCreateParams,
    "WTAutoResponderHit": wTAutoResponderHit_1.WTAutoResponderHit,
    "WTAutoResponderHitOutcome": wTAutoResponderHitOutcome_1.WTAutoResponderHitOutcome,
    "WTAutoResponderUpdateParams": wTAutoResponderUpdateParams_1.WTAutoResponderUpdateParams,
    "WTBillingChangePlan": wTBillingChangePlan_1.WTBillingChangePlan,
    "WTBillingChangePlanBillingCadence": wTBillingChangePlanBillingCadence_1.WTBillingChangePlanBillingCadence,
    "WTBillingKeepPlanResponse": wTBillingKeepPlanResponse_1.WTBillingKeepPlanResponse,
    "WTBillingSavePaymentMethod": wTBillingSavePaymentMethod_1.WTBillingSavePaymentMethod,
    "WTBillingSetIndustry": wTBillingSetIndustry_1.WTBillingSetIndustry,
    "WTBillingVerifyPaymentMethodResponse": wTBillingVerifyPaymentMethodResponse_1.WTBillingVerifyPaymentMethodResponse,
    "WTBillingVerifyPaymentMethodResponseBillingCadence": wTBillingVerifyPaymentMethodResponseBillingCadence_1.WTBillingVerifyPaymentMethodResponseBillingCadence,
    "WTBrandingFooterLink": wTBrandingFooterLink_1.WTBrandingFooterLink,
    "WTCartLineInput": wTCartLineInput_1.WTCartLineInput,
    "WTCartLineOption": wTCartLineOption_1.WTCartLineOption,
    "WTCartLineProblem": wTCartLineProblem_1.WTCartLineProblem,
    "WTCartLineQuote": wTCartLineQuote_1.WTCartLineQuote,
    "WTCartPriceRequest": wTCartPriceRequest_1.WTCartPriceRequest,
    "WTCartQuote": wTCartQuote_1.WTCartQuote,
    "WTCertificateDealCreateRequest": wTCertificateDealCreateRequest_1.WTCertificateDealCreateRequest,
    "WTCertificateDealCreateRequestEntitlementType": wTCertificateDealCreateRequestEntitlementType_1.WTCertificateDealCreateRequestEntitlementType,
    "WTCertificateEntitlementSnapshot": wTCertificateEntitlementSnapshot_1.WTCertificateEntitlementSnapshot,
    "WTCertificatePurchaseRequest": wTCertificatePurchaseRequest_1.WTCertificatePurchaseRequest,
    "WTConnectAccountStatus": wTConnectAccountStatus_1.WTConnectAccountStatus,
    "WTConnectMoney": wTConnectMoney_1.WTConnectMoney,
    "WTConnectOnboardingLinkRequest": wTConnectOnboardingLinkRequest_1.WTConnectOnboardingLinkRequest,
    "WTConnectOnboardingLinkResponse": wTConnectOnboardingLinkResponse_1.WTConnectOnboardingLinkResponse,
    "WTConnectOnboardingStatus": wTConnectOnboardingStatus_1.WTConnectOnboardingStatus,
    "WTConnectPaymentsSummary": wTConnectPaymentsSummary_1.WTConnectPaymentsSummary,
    "WTConnectPaymentsSummaryBalance": wTConnectPaymentsSummaryBalance_1.WTConnectPaymentsSummaryBalance,
    "WTConnectRequirements": wTConnectRequirements_1.WTConnectRequirements,
    "WTCountResult": wTCountResult_1.WTCountResult,
    "WTCurrentMerchantTermsVersion": wTCurrentMerchantTermsVersion_1.WTCurrentMerchantTermsVersion,
    "WTCustomDomain": wTCustomDomain_1.WTCustomDomain,
    "WTCustomDomainAdoption": wTCustomDomainAdoption_1.WTCustomDomainAdoption,
    "WTCustomDomainError": wTCustomDomainError_1.WTCustomDomainError,
    "WTCustomDomainRequest": wTCustomDomainRequest_1.WTCustomDomainRequest,
    "WTCustomDomainState": wTCustomDomainState_1.WTCustomDomainState,
    "WTCustomDomainTXT": wTCustomDomainTXT_1.WTCustomDomainTXT,
    "WTCustomerSearchByMemberID": wTCustomerSearchByMemberID_1.WTCustomerSearchByMemberID,
    "WTCustomerSearchByPhoneNumber": wTCustomerSearchByPhoneNumber_1.WTCustomerSearchByPhoneNumber,
    "WTDiningCreateParams": wTDiningCreateParams_1.WTDiningCreateParams,
    "WTDiningUpdateParams": wTDiningUpdateParams_1.WTDiningUpdateParams,
    "WTDisclosureBasis": wTDisclosureBasis_1.WTDisclosureBasis,
    "WTDressCode": wTDressCode_1.WTDressCode,
    "WTDynamicVoucher": wTDynamicVoucher_1.WTDynamicVoucher,
    "WTDynamicVoucherCreateParams": wTDynamicVoucherCreateParams_1.WTDynamicVoucherCreateParams,
    "WTDynamicVoucherRedemption": wTDynamicVoucherRedemption_1.WTDynamicVoucherRedemption,
    "WTDynamicVoucherRedemptionTransactionType": wTDynamicVoucherRedemptionTransactionType_1.WTDynamicVoucherRedemptionTransactionType,
    "WTDynamicVoucherSummary": wTDynamicVoucherSummary_1.WTDynamicVoucherSummary,
    "WTDynamicVoucherSummaryStatus": wTDynamicVoucherSummaryStatus_1.WTDynamicVoucherSummaryStatus,
    "WTDynamicVoucherUpdateParams": wTDynamicVoucherUpdateParams_1.WTDynamicVoucherUpdateParams,
    "WTEarlyOptIn": wTEarlyOptIn_1.WTEarlyOptIn,
    "WTEarlyOptInCount": wTEarlyOptInCount_1.WTEarlyOptInCount,
    "WTEarlyOptInImportRequest": wTEarlyOptInImportRequest_1.WTEarlyOptInImportRequest,
    "WTEarlyOptInImportResult": wTEarlyOptInImportResult_1.WTEarlyOptInImportResult,
    "WTEarlyOptInPage": wTEarlyOptInPage_1.WTEarlyOptInPage,
    "WTEarlyOptInSkipCount": wTEarlyOptInSkipCount_1.WTEarlyOptInSkipCount,
    "WTEarlyOptInTier": wTEarlyOptInTier_1.WTEarlyOptInTier,
    "WTEmailSubscriberCreateParams": wTEmailSubscriberCreateParams_1.WTEmailSubscriberCreateParams,
    "WTEmailSubscriberCreateParamsWalletUI": wTEmailSubscriberCreateParamsWalletUI_1.WTEmailSubscriberCreateParamsWalletUI,
    "WTEmailSubscriberUpdateParams": wTEmailSubscriberUpdateParams_1.WTEmailSubscriberUpdateParams,
    "WTEmployee": wTEmployee_1.WTEmployee,
    "WTEmployeeAPIKey": wTEmployeeAPIKey_1.WTEmployeeAPIKey,
    "WTEmployeeAPIKeyCreateParams": wTEmployeeAPIKeyCreateParams_1.WTEmployeeAPIKeyCreateParams,
    "WTEmployeeAPIKeyUpdateParams": wTEmployeeAPIKeyUpdateParams_1.WTEmployeeAPIKeyUpdateParams,
    "WTEmployeeAlertServiceCreate": wTEmployeeAlertServiceCreate_1.WTEmployeeAlertServiceCreate,
    "WTEmployeeAlertStatus": wTEmployeeAlertStatus_1.WTEmployeeAlertStatus,
    "WTEmployeeCreate": wTEmployeeCreate_1.WTEmployeeCreate,
    "WTEmployeeCreateDocument": wTEmployeeCreateDocument_1.WTEmployeeCreateDocument,
    "WTEmployeeCreateMediaFile": wTEmployeeCreateMediaFile_1.WTEmployeeCreateMediaFile,
    "WTEmployeeFileCreate": wTEmployeeFileCreate_1.WTEmployeeFileCreate,
    "WTEmployeeImportRecords": wTEmployeeImportRecords_1.WTEmployeeImportRecords,
    "WTEmployeeNotification": wTEmployeeNotification_1.WTEmployeeNotification,
    "WTEmployeeNotificationType": wTEmployeeNotificationType_1.WTEmployeeNotificationType,
    "WTEmployeePeerRoles": wTEmployeePeerRoles_1.WTEmployeePeerRoles,
    "WTEmployeeS3FilePresign": wTEmployeeS3FilePresign_1.WTEmployeeS3FilePresign,
    "WTEmployeeS3FilePresignContext": wTEmployeeS3FilePresignContext_1.WTEmployeeS3FilePresignContext,
    "WTEmployeeScheduleSMSCampaignBroadcast": wTEmployeeScheduleSMSCampaignBroadcast_1.WTEmployeeScheduleSMSCampaignBroadcast,
    "WTEmployeeScheduleSimpleSMS": wTEmployeeScheduleSimpleSMS_1.WTEmployeeScheduleSimpleSMS,
    "WTEmployeeScheduleSimpleSMSListType": wTEmployeeScheduleSimpleSMSListType_1.WTEmployeeScheduleSimpleSMSListType,
    "WTEmployeeScheduleSimpleSMSToRecipient": wTEmployeeScheduleSimpleSMSToRecipient_1.WTEmployeeScheduleSimpleSMSToRecipient,
    "WTEmployeeSendHelpDeskResponse": wTEmployeeSendHelpDeskResponse_1.WTEmployeeSendHelpDeskResponse,
    "WTEmployeeUpdate": wTEmployeeUpdate_1.WTEmployeeUpdate,
    "WTEmployeeUpdateRecords": wTEmployeeUpdateRecords_1.WTEmployeeUpdateRecords,
    "WTFetchWalletPaymentObjectsWithToken": wTFetchWalletPaymentObjectsWithToken_1.WTFetchWalletPaymentObjectsWithToken,
    "WTFinancingSoftPullRequest": wTFinancingSoftPullRequest_1.WTFinancingSoftPullRequest,
    "WTFinancingSoftPullResponse": wTFinancingSoftPullResponse_1.WTFinancingSoftPullResponse,
    "WTFulfillmentMode": wTFulfillmentMode_1.WTFulfillmentMode,
    "WTGamingCreateParams": wTGamingCreateParams_1.WTGamingCreateParams,
    "WTGamingUpdateParams": wTGamingUpdateParams_1.WTGamingUpdateParams,
    "WTGiftCardPurchaseRequest": wTGiftCardPurchaseRequest_1.WTGiftCardPurchaseRequest,
    "WTGiftClaimRequest": wTGiftClaimRequest_1.WTGiftClaimRequest,
    "WTGooglePassStyle": wTGooglePassStyle_1.WTGooglePassStyle,
    "WTGuestAmountBreakdown": wTGuestAmountBreakdown_1.WTGuestAmountBreakdown,
    "WTGuestAvailableCredit": wTGuestAvailableCredit_1.WTGuestAvailableCredit,
    "WTGuestAvailableCreditRequest": wTGuestAvailableCreditRequest_1.WTGuestAvailableCreditRequest,
    "WTGuestCreatePaymentIntentRequest": wTGuestCreatePaymentIntentRequest_1.WTGuestCreatePaymentIntentRequest,
    "WTGuestCreatePaymentIntentResponse": wTGuestCreatePaymentIntentResponse_1.WTGuestCreatePaymentIntentResponse,
    "WTGuestDonationRequest": wTGuestDonationRequest_1.WTGuestDonationRequest,
    "WTGuestDonationRequestType": wTGuestDonationRequestType_1.WTGuestDonationRequestType,
    "WTGuestOrderReceipt": wTGuestOrderReceipt_1.WTGuestOrderReceipt,
    "WTGuestReleaseCheckout": wTGuestReleaseCheckout_1.WTGuestReleaseCheckout,
    "WTGuestReleaseCheckoutRequest": wTGuestReleaseCheckoutRequest_1.WTGuestReleaseCheckoutRequest,
    "WTHours": wTHours_1.WTHours,
    "WTHoursSpecialDate": wTHoursSpecialDate_1.WTHoursSpecialDate,
    "WTHoursWindow": wTHoursWindow_1.WTHoursWindow,
    "WTImageGridCreateParams": wTImageGridCreateParams_1.WTImageGridCreateParams,
    "WTImageGridUpdateParams": wTImageGridUpdateParams_1.WTImageGridUpdateParams,
    "WTImportConsentBasis": wTImportConsentBasis_1.WTImportConsentBasis,
    "WTImportedList": wTImportedList_1.WTImportedList,
    "WTImportedListRecipientFromMembershipTierImport": wTImportedListRecipientFromMembershipTierImport_1.WTImportedListRecipientFromMembershipTierImport,
    "WTImportedListRecipientFromMembershipTierImportTierID": wTImportedListRecipientFromMembershipTierImportTierID_1.WTImportedListRecipientFromMembershipTierImportTierID,
    "WTImportedListRecipientImport": wTImportedListRecipientImport_1.WTImportedListRecipientImport,
    "WTInfoGenesisLookupRequestErrors": wTInfoGenesisLookupRequestErrors_1.WTInfoGenesisLookupRequestErrors,
    "WTInfoGenesisRecordFilterParameters": wTInfoGenesisRecordFilterParameters_1.WTInfoGenesisRecordFilterParameters,
    "WTInfoGenesisRoutingIDs": wTInfoGenesisRoutingIDs_1.WTInfoGenesisRoutingIDs,
    "WTInfoGenesisUniquePostingIDs": wTInfoGenesisUniquePostingIDs_1.WTInfoGenesisUniquePostingIDs,
    "WTItemActionType": wTItemActionType_1.WTItemActionType,
    "WTItemBadge": wTItemBadge_1.WTItemBadge,
    "WTItemPhoto": wTItemPhoto_1.WTItemPhoto,
    "WTLeadFiConsumerProfile": wTLeadFiConsumerProfile_1.WTLeadFiConsumerProfile,
    "WTLeadFiConsumerProfileAddress": wTLeadFiConsumerProfileAddress_1.WTLeadFiConsumerProfileAddress,
    "WTLeadFiConsumerProfileAssets": wTLeadFiConsumerProfileAssets_1.WTLeadFiConsumerProfileAssets,
    "WTLeadFiConsumerProfileIncome": wTLeadFiConsumerProfileIncome_1.WTLeadFiConsumerProfileIncome,
    "WTLeadFiCreditOffer": wTLeadFiCreditOffer_1.WTLeadFiCreditOffer,
    "WTLeadFiInquiryResult": wTLeadFiInquiryResult_1.WTLeadFiInquiryResult,
    "WTLocalInstance": wTLocalInstance_1.WTLocalInstance,
    "WTLoungeCreateParams": wTLoungeCreateParams_1.WTLoungeCreateParams,
    "WTLoungeUpdateParams": wTLoungeUpdateParams_1.WTLoungeUpdateParams,
    "WTMediaFile": wTMediaFile_1.WTMediaFile,
    "WTMediaFileStatus": wTMediaFileStatus_1.WTMediaFileStatus,
    "WTMediaProcessedReport": wTMediaProcessedReport_1.WTMediaProcessedReport,
    "WTMediaProcessedReportStatus": wTMediaProcessedReportStatus_1.WTMediaProcessedReportStatus,
    "WTMediaUploadRequest": wTMediaUploadRequest_1.WTMediaUploadRequest,
    "WTMediaUploadTicket": wTMediaUploadTicket_1.WTMediaUploadTicket,
    "WTMember": wTMember_1.WTMember,
    "WTMemberCreationParams": wTMemberCreationParams_1.WTMemberCreationParams,
    "WTMemberUpdateAppliedReport": wTMemberUpdateAppliedReport_1.WTMemberUpdateAppliedReport,
    "WTMemberUpdateAppliedReportStatus": wTMemberUpdateAppliedReportStatus_1.WTMemberUpdateAppliedReportStatus,
    "WTMemberUpdateJob": wTMemberUpdateJob_1.WTMemberUpdateJob,
    "WTMemberUpdateJobRequest": wTMemberUpdateJobRequest_1.WTMemberUpdateJobRequest,
    "WTMemberUpdateJobStatus": wTMemberUpdateJobStatus_1.WTMemberUpdateJobStatus,
    "WTMemberUpdateParams": wTMemberUpdateParams_1.WTMemberUpdateParams,
    "WTMemberUpdatePreviewReport": wTMemberUpdatePreviewReport_1.WTMemberUpdatePreviewReport,
    "WTMemberUpdateRevertRefusal": wTMemberUpdateRevertRefusal_1.WTMemberUpdateRevertRefusal,
    "WTMemberUpdateRevertRefusalReason": wTMemberUpdateRevertRefusalReason_1.WTMemberUpdateRevertRefusalReason,
    "WTMemberUpdateRevertResult": wTMemberUpdateRevertResult_1.WTMemberUpdateRevertResult,
    "WTMembershipTier": wTMembershipTier_1.WTMembershipTier,
    "WTMembershipTierCreationParams": wTMembershipTierCreationParams_1.WTMembershipTierCreationParams,
    "WTMembershipTierId": wTMembershipTierId_1.WTMembershipTierId,
    "WTMembershipTierUpdateParams": wTMembershipTierUpdateParams_1.WTMembershipTierUpdateParams,
    "WTMembershipTierWithMemberCount": wTMembershipTierWithMemberCount_1.WTMembershipTierWithMemberCount,
    "WTMenu": wTMenu_1.WTMenu,
    "WTMenuCategory": wTMenuCategory_1.WTMenuCategory,
    "WTMenuCreateParams": wTMenuCreateParams_1.WTMenuCreateParams,
    "WTMenuDietaryTag": wTMenuDietaryTag_1.WTMenuDietaryTag,
    "WTMenuItem": wTMenuItem_1.WTMenuItem,
    "WTMenuItemCreateParams": wTMenuItemCreateParams_1.WTMenuItemCreateParams,
    "WTMenuItemUpdateParams": wTMenuItemUpdateParams_1.WTMenuItemUpdateParams,
    "WTMenuOption": wTMenuOption_1.WTMenuOption,
    "WTMenuOptionGroup": wTMenuOptionGroup_1.WTMenuOptionGroup,
    "WTMenuOptionGroupCreateParams": wTMenuOptionGroupCreateParams_1.WTMenuOptionGroupCreateParams,
    "WTMenuOptionGroupUpdateParams": wTMenuOptionGroupUpdateParams_1.WTMenuOptionGroupUpdateParams,
    "WTMenuScheduleWindow": wTMenuScheduleWindow_1.WTMenuScheduleWindow,
    "WTMenuTaxCategory": wTMenuTaxCategory_1.WTMenuTaxCategory,
    "WTMenuUpdateParams": wTMenuUpdateParams_1.WTMenuUpdateParams,
    "WTMenuVenue": wTMenuVenue_1.WTMenuVenue,
    "WTMenuVenueType": wTMenuVenueType_1.WTMenuVenueType,
    "WTMerchantCredit": wTMerchantCredit_1.WTMerchantCredit,
    "WTMerchantCreditCreationParams": wTMerchantCreditCreationParams_1.WTMerchantCreditCreationParams,
    "WTMerchantURLCreate": wTMerchantURLCreate_1.WTMerchantURLCreate,
    "WTMerchantURLPathRequest": wTMerchantURLPathRequest_1.WTMerchantURLPathRequest,
    "WTMerchantURLUpdate": wTMerchantURLUpdate_1.WTMerchantURLUpdate,
    "WTMerchantUpdate": wTMerchantUpdate_1.WTMerchantUpdate,
    "WTMerchantUpdatePOSIntegration": wTMerchantUpdatePOSIntegration_1.WTMerchantUpdatePOSIntegration,
    "WTMerchantUpdatePointsOfContact": wTMerchantUpdatePointsOfContact_1.WTMerchantUpdatePointsOfContact,
    "WTMessageInstance": wTMessageInstance_1.WTMessageInstance,
    "WTMessageType": wTMessageType_1.WTMessageType,
    "WTNewsArticleCreateParams": wTNewsArticleCreateParams_1.WTNewsArticleCreateParams,
    "WTNewsArticleUpdateParams": wTNewsArticleUpdateParams_1.WTNewsArticleUpdateParams,
    "WTOpenNow": wTOpenNow_1.WTOpenNow,
    "WTOptInList": wTOptInList_1.WTOptInList,
    "WTOptInListCreationParams": wTOptInListCreationParams_1.WTOptInListCreationParams,
    "WTOrder": wTOrder_1.WTOrder,
    "WTOrderLineItem": wTOrderLineItem_1.WTOrderLineItem,
    "WTOrderLineOption": wTOrderLineOption_1.WTOrderLineOption,
    "WTOrderingSettings": wTOrderingSettings_1.WTOrderingSettings,
    "WTOrderingSettingsUpdateParams": wTOrderingSettingsUpdateParams_1.WTOrderingSettingsUpdateParams,
    "WTOtpChannel": wTOtpChannel_1.WTOtpChannel,
    "WTPassBrandKit": wTPassBrandKit_1.WTPassBrandKit,
    "WTPassStyleResponse": wTPassStyleResponse_1.WTPassStyleResponse,
    "WTPassStyleResponseApple": wTPassStyleResponseApple_1.WTPassStyleResponseApple,
    "WTPassStyleResponseGoogle": wTPassStyleResponseGoogle_1.WTPassStyleResponseGoogle,
    "WTPassStyleResponseProviders": wTPassStyleResponseProviders_1.WTPassStyleResponseProviders,
    "WTPassStyleResponseProvidersApple": wTPassStyleResponseProvidersApple_1.WTPassStyleResponseProvidersApple,
    "WTPaymentDesign": wTPaymentDesign_1.WTPaymentDesign,
    "WTPaymentDesignCreateParams": wTPaymentDesignCreateParams_1.WTPaymentDesignCreateParams,
    "WTPaymentDesignUpdateParams": wTPaymentDesignUpdateParams_1.WTPaymentDesignUpdateParams,
    "WTPerformanceCreateParams": wTPerformanceCreateParams_1.WTPerformanceCreateParams,
    "WTPerformanceUpdateParams": wTPerformanceUpdateParams_1.WTPerformanceUpdateParams,
    "WTPlanTier": wTPlanTier_1.WTPlanTier,
    "WTPointsAdjustParams": wTPointsAdjustParams_1.WTPointsAdjustParams,
    "WTPointsAdjustResult": wTPointsAdjustResult_1.WTPointsAdjustResult,
    "WTPointsAwardParams": wTPointsAwardParams_1.WTPointsAwardParams,
    "WTPointsAwardResult": wTPointsAwardResult_1.WTPointsAwardResult,
    "WTPointsAwardUndoResult": wTPointsAwardUndoResult_1.WTPointsAwardUndoResult,
    "WTPointsAwardUndoResultTierReverted": wTPointsAwardUndoResultTierReverted_1.WTPointsAwardUndoResultTierReverted,
    "WTPointsLedgerEntry": wTPointsLedgerEntry_1.WTPointsLedgerEntry,
    "WTPointsLedgerEntryType": wTPointsLedgerEntryType_1.WTPointsLedgerEntryType,
    "WTPointsLedgerPage": wTPointsLedgerPage_1.WTPointsLedgerPage,
    "WTPointsSettings": wTPointsSettings_1.WTPointsSettings,
    "WTPointsSettingsSaveParams": wTPointsSettingsSaveParams_1.WTPointsSettingsSaveParams,
    "WTPointsTierReverted": wTPointsTierReverted_1.WTPointsTierReverted,
    "WTPosMachine": wTPosMachine_1.WTPosMachine,
    "WTPosMachineCreateParams": wTPosMachineCreateParams_1.WTPosMachineCreateParams,
    "WTPosMachineUpdateParams": wTPosMachineUpdateParams_1.WTPosMachineUpdateParams,
    "WTPrivacyRequestChannel": wTPrivacyRequestChannel_1.WTPrivacyRequestChannel,
    "WTPrizeGamePlacement": wTPrizeGamePlacement_1.WTPrizeGamePlacement,
    "WTPrizeGamePlayLimitPeriod": wTPrizeGamePlayLimitPeriod_1.WTPrizeGamePlayLimitPeriod,
    "WTPrizeGamePlayRequest": wTPrizeGamePlayRequest_1.WTPrizeGamePlayRequest,
    "WTPrizeGamePlayResult": wTPrizeGamePlayResult_1.WTPrizeGamePlayResult,
    "WTPrizeGamePlayResultOutcome": wTPrizeGamePlayResultOutcome_1.WTPrizeGamePlayResultOutcome,
    "WTPrizeGamePlayResultPrize": wTPrizeGamePlayResultPrize_1.WTPrizeGamePlayResultPrize,
    "WTPrizeGameState": wTPrizeGameState_1.WTPrizeGameState,
    "WTPrizeGameStateEntry": wTPrizeGameStateEntry_1.WTPrizeGameStateEntry,
    "WTPrizeGameTrigger": wTPrizeGameTrigger_1.WTPrizeGameTrigger,
    "WTPrizeGameType": wTPrizeGameType_1.WTPrizeGameType,
    "WTPrizeItemRules": wTPrizeItemRules_1.WTPrizeItemRules,
    "WTPrizePromotion": wTPrizePromotion_1.WTPrizePromotion,
    "WTPrizePromotionCreateParams": wTPrizePromotionCreateParams_1.WTPrizePromotionCreateParams,
    "WTPrizePromotionItem": wTPrizePromotionItem_1.WTPrizePromotionItem,
    "WTPrizePromotionItemCreateParams": wTPrizePromotionItemCreateParams_1.WTPrizePromotionItemCreateParams,
    "WTPrizePromotionLargePoolStates": wTPrizePromotionLargePoolStates_1.WTPrizePromotionLargePoolStates,
    "WTPrizePromotionPrizeTier": wTPrizePromotionPrizeTier_1.WTPrizePromotionPrizeTier,
    "WTPrizePromotionUpdateParams": wTPrizePromotionUpdateParams_1.WTPrizePromotionUpdateParams,
    "WTProductCreateParams": wTProductCreateParams_1.WTProductCreateParams,
    "WTProductUpdateParams": wTProductUpdateParams_1.WTProductUpdateParams,
    "WTPromoCodeCreateParams": wTPromoCodeCreateParams_1.WTPromoCodeCreateParams,
    "WTPromoCodeUpdateParams": wTPromoCodeUpdateParams_1.WTPromoCodeUpdateParams,
    "WTPublicBranding": wTPublicBranding_1.WTPublicBranding,
    "WTPublicItemBranding": wTPublicItemBranding_1.WTPublicItemBranding,
    "WTPublicVanityPage": wTPublicVanityPage_1.WTPublicVanityPage,
    "WTPublicVanityPageMerchant": wTPublicVanityPageMerchant_1.WTPublicVanityPageMerchant,
    "WTQRCodeDesign": wTQRCodeDesign_1.WTQRCodeDesign,
    "WTQRCodeDesignCreateParams": wTQRCodeDesignCreateParams_1.WTQRCodeDesignCreateParams,
    "WTQRCodeDesignUpdateParams": wTQRCodeDesignUpdateParams_1.WTQRCodeDesignUpdateParams,
    "WTQuickLink": wTQuickLink_1.WTQuickLink,
    "WTQuickLinkCreateParams": wTQuickLinkCreateParams_1.WTQuickLinkCreateParams,
    "WTQuickLinkLinkBookSectionID": wTQuickLinkLinkBookSectionID_1.WTQuickLinkLinkBookSectionID,
    "WTQuickLinkSectionCreateParams": wTQuickLinkSectionCreateParams_1.WTQuickLinkSectionCreateParams,
    "WTQuickLinkSectionUpdateParams": wTQuickLinkSectionUpdateParams_1.WTQuickLinkSectionUpdateParams,
    "WTQuickLinkUpdateParams": wTQuickLinkUpdateParams_1.WTQuickLinkUpdateParams,
    "WTQuietHoursStatus": wTQuietHoursStatus_1.WTQuietHoursStatus,
    "WTRelatedItemAdminRef": wTRelatedItemAdminRef_1.WTRelatedItemAdminRef,
    "WTRelatedItemRef": wTRelatedItemRef_1.WTRelatedItemRef,
    "WTRelatedItemSearchResult": wTRelatedItemSearchResult_1.WTRelatedItemSearchResult,
    "WTRelatedItemSearchResults": wTRelatedItemSearchResults_1.WTRelatedItemSearchResults,
    "WTRelatedItemSourceType": wTRelatedItemSourceType_1.WTRelatedItemSourceType,
    "WTRelatedItemStatus": wTRelatedItemStatus_1.WTRelatedItemStatus,
    "WTRelatedItemType": wTRelatedItemType_1.WTRelatedItemType,
    "WTRelatedItemUsage": wTRelatedItemUsage_1.WTRelatedItemUsage,
    "WTRelatedItems": wTRelatedItems_1.WTRelatedItems,
    "WTRelatedItemsUpdate": wTRelatedItemsUpdate_1.WTRelatedItemsUpdate,
    "WTRole": wTRole_1.WTRole,
    "WTRoomAmenity": wTRoomAmenity_1.WTRoomAmenity,
    "WTRoomRateCreateParams": wTRoomRateCreateParams_1.WTRoomRateCreateParams,
    "WTRoomRateUpdateParams": wTRoomRateUpdateParams_1.WTRoomRateUpdateParams,
    "WTRoomSizeUnit": wTRoomSizeUnit_1.WTRoomSizeUnit,
    "WTSMSAcquirePhoneNumber": wTSMSAcquirePhoneNumber_1.WTSMSAcquirePhoneNumber,
    "WTSMSImportOptInListSubscribers": wTSMSImportOptInListSubscribers_1.WTSMSImportOptInListSubscribers,
    "WTSMSImportedListCreate": wTSMSImportedListCreate_1.WTSMSImportedListCreate,
    "WTSMSOptInListSourceCreate": wTSMSOptInListSourceCreate_1.WTSMSOptInListSourceCreate,
    "WTSMSUpdatePhoneNumberConfig": wTSMSUpdatePhoneNumberConfig_1.WTSMSUpdatePhoneNumberConfig,
    "WTSegmentAdvisory": wTSegmentAdvisory_1.WTSegmentAdvisory,
    "WTSegmentAdvisoryRecommend": wTSegmentAdvisoryRecommend_1.WTSegmentAdvisoryRecommend,
    "WTSegmentEstimate": wTSegmentEstimate_1.WTSegmentEstimate,
    "WTSegmentEstimateEncoding": wTSegmentEstimateEncoding_1.WTSegmentEstimateEncoding,
    "WTSegmentEstimateRequest": wTSegmentEstimateRequest_1.WTSegmentEstimateRequest,
    "WTSendFreeze": wTSendFreeze_1.WTSendFreeze,
    "WTSendFreezeStatus": wTSendFreezeStatus_1.WTSendFreezeStatus,
    "WTServiceCreateParams": wTServiceCreateParams_1.WTServiceCreateParams,
    "WTServiceUpdateParams": wTServiceUpdateParams_1.WTServiceUpdateParams,
    "WTSettingsSetPassword": wTSettingsSetPassword_1.WTSettingsSetPassword,
    "WTShareActivityReport": wTShareActivityReport_1.WTShareActivityReport,
    "WTShareActivityRow": wTShareActivityRow_1.WTShareActivityRow,
    "WTSmsCreditGrant": wTSmsCreditGrant_1.WTSmsCreditGrant,
    "WTSmsCreditGrantCreate": wTSmsCreditGrantCreate_1.WTSmsCreditGrantCreate,
    "WTSmsCreditOverdraftUpdate": wTSmsCreditOverdraftUpdate_1.WTSmsCreditOverdraftUpdate,
    "WTSmsCreditSummary": wTSmsCreditSummary_1.WTSmsCreditSummary,
    "WTSmsSubscriberCreateParams": wTSmsSubscriberCreateParams_1.WTSmsSubscriberCreateParams,
    "WTSmsSubscriberCreateParamsWalletUI": wTSmsSubscriberCreateParamsWalletUI_1.WTSmsSubscriberCreateParamsWalletUI,
    "WTSmsSubscriberUpdateParams": wTSmsSubscriberUpdateParams_1.WTSmsSubscriberUpdateParams,
    "WTStaticVoucher": wTStaticVoucher_1.WTStaticVoucher,
    "WTStaticVoucherCampaign": wTStaticVoucherCampaign_1.WTStaticVoucherCampaign,
    "WTStaticVoucherCampaignPreviewMessagesByPage": wTStaticVoucherCampaignPreviewMessagesByPage_1.WTStaticVoucherCampaignPreviewMessagesByPage,
    "WTStaticVoucherCreateParams": wTStaticVoucherCreateParams_1.WTStaticVoucherCreateParams,
    "WTStaticVoucherUpdateParams": wTStaticVoucherUpdateParams_1.WTStaticVoucherUpdateParams,
    "WTSystemApprovePhoneNumber": wTSystemApprovePhoneNumber_1.WTSystemApprovePhoneNumber,
    "WTSystemRoleCreate": wTSystemRoleCreate_1.WTSystemRoleCreate,
    "WTTCPAFilter": wTTCPAFilter_1.WTTCPAFilter,
    "WTTCPAOpt": wTTCPAOpt_1.WTTCPAOpt,
    "WTTCPAOptListID": wTTCPAOptListID_1.WTTCPAOptListID,
    "WTTCPAOptSourceID": wTTCPAOptSourceID_1.WTTCPAOptSourceID,
    "WTTCPAPrivacyRequest": wTTCPAPrivacyRequest_1.WTTCPAPrivacyRequest,
    "WTTCPAPrivacyRequestForMerchant": wTTCPAPrivacyRequestForMerchant_1.WTTCPAPrivacyRequestForMerchant,
    "WTTCPAPrivacyRequestForMerchantMerchantID": wTTCPAPrivacyRequestForMerchantMerchantID_1.WTTCPAPrivacyRequestForMerchantMerchantID,
    "WTTCPAPrivacyRequestResult": wTTCPAPrivacyRequestResult_1.WTTCPAPrivacyRequestResult,
    "WTTicket": wTTicket_1.WTTicket,
    "WTTicketCreateParams": wTTicketCreateParams_1.WTTicketCreateParams,
    "WTTicketImportStarted": wTTicketImportStarted_1.WTTicketImportStarted,
    "WTTicketReachStats": wTTicketReachStats_1.WTTicketReachStats,
    "WTTicketUpdateParams": wTTicketUpdateParams_1.WTTicketUpdateParams,
    "WTTierThresholdApplyResult": wTTierThresholdApplyResult_1.WTTierThresholdApplyResult,
    "WTTierThresholdDirection": wTTierThresholdDirection_1.WTTierThresholdDirection,
    "WTTierThresholdParams": wTTierThresholdParams_1.WTTierThresholdParams,
    "WTTierThresholdPreview": wTTierThresholdPreview_1.WTTierThresholdPreview,
    "WTTierThresholdUndoParams": wTTierThresholdUndoParams_1.WTTierThresholdUndoParams,
    "WTTierThresholdUndoResult": wTTierThresholdUndoResult_1.WTTierThresholdUndoResult,
    "WTTierThresholdVersion": wTTierThresholdVersion_1.WTTierThresholdVersion,
    "WTTierThresholdVersionKind": wTTierThresholdVersionKind_1.WTTierThresholdVersionKind,
    "WTTrafficClass": wTTrafficClass_1.WTTrafficClass,
    "WTTwilioRequestAuthyCode": wTTwilioRequestAuthyCode_1.WTTwilioRequestAuthyCode,
    "WTTwilioVerifyAuthyCode": wTTwilioVerifyAuthyCode_1.WTTwilioVerifyAuthyCode,
    "WTTwilioVerifyAuthyCodeResponse": wTTwilioVerifyAuthyCodeResponse_1.WTTwilioVerifyAuthyCodeResponse,
    "WTTwoFactorCode": wTTwoFactorCode_1.WTTwoFactorCode,
    "WTTwoFactorDisable": wTTwoFactorDisable_1.WTTwoFactorDisable,
    "WTTwoFactorRecoveryCodes": wTTwoFactorRecoveryCodes_1.WTTwoFactorRecoveryCodes,
    "WTTwoFactorSetup": wTTwoFactorSetup_1.WTTwoFactorSetup,
    "WTTwoFactorSetupRequest": wTTwoFactorSetupRequest_1.WTTwoFactorSetupRequest,
    "WTTwoFactorStatus": wTTwoFactorStatus_1.WTTwoFactorStatus,
    "WTVenueAgeLimit": wTVenueAgeLimit_1.WTVenueAgeLimit,
    "WTVideoCreateParams": wTVideoCreateParams_1.WTVideoCreateParams,
    "WTVideoOrientation": wTVideoOrientation_1.WTVideoOrientation,
    "WTVideoPlaybackSource": wTVideoPlaybackSource_1.WTVideoPlaybackSource,
    "WTVideoPlaybackSourceType": wTVideoPlaybackSourceType_1.WTVideoPlaybackSourceType,
    "WTVideoStatus": wTVideoStatus_1.WTVideoStatus,
    "WTVideoUpdateParams": wTVideoUpdateParams_1.WTVideoUpdateParams,
    "WTVideoUploadProvision": wTVideoUploadProvision_1.WTVideoUploadProvision,
    "WTVideoUploadProvisionParams": wTVideoUploadProvisionParams_1.WTVideoUploadProvisionParams,
    "WTVideoUploadProvisionProvider": wTVideoUploadProvisionProvider_1.WTVideoUploadProvisionProvider,
    "WTVirtualBusinessCardCreateParams": wTVirtualBusinessCardCreateParams_1.WTVirtualBusinessCardCreateParams,
    "WTVirtualBusinessCardUpdateParams": wTVirtualBusinessCardUpdateParams_1.WTVirtualBusinessCardUpdateParams,
    "WTWalletConfigurationSaveWalletRecord": wTWalletConfigurationSaveWalletRecord_1.WTWalletConfigurationSaveWalletRecord,
    "WTWalletConfigurationSaveWalletRecordApplePassStyle": wTWalletConfigurationSaveWalletRecordApplePassStyle_1.WTWalletConfigurationSaveWalletRecordApplePassStyle,
    "WTWalletConfigurationSaveWalletRecordDonationLabel": wTWalletConfigurationSaveWalletRecordDonationLabel_1.WTWalletConfigurationSaveWalletRecordDonationLabel,
    "WTWalletConfigurationSaveWalletRecordGooglePassStyle": wTWalletConfigurationSaveWalletRecordGooglePassStyle_1.WTWalletConfigurationSaveWalletRecordGooglePassStyle,
    "WTWalletConfigurationSaveWalletRecordPassBrandKit": wTWalletConfigurationSaveWalletRecordPassBrandKit_1.WTWalletConfigurationSaveWalletRecordPassBrandKit,
    "WTWalletConfigurationSaveWalletRecordSmsOptInSourceID": wTWalletConfigurationSaveWalletRecordSmsOptInSourceID_1.WTWalletConfigurationSaveWalletRecordSmsOptInSourceID,
    "WTWalletCornerStyle": wTWalletCornerStyle_1.WTWalletCornerStyle,
    "WTWalletHeaderStyle": wTWalletHeaderStyle_1.WTWalletHeaderStyle,
    "WTWalletItemRedemption": wTWalletItemRedemption_1.WTWalletItemRedemption,
    "WTWalletMenuSectionColors": wTWalletMenuSectionColors_1.WTWalletMenuSectionColors,
    "WTWalletMenuStyle": wTWalletMenuStyle_1.WTWalletMenuStyle,
    "WTWalletObjectPrefixCounts": wTWalletObjectPrefixCounts_1.WTWalletObjectPrefixCounts,
    "WTWalletOrdering": wTWalletOrdering_1.WTWalletOrdering,
    "WTWalletPageView": wTWalletPageView_1.WTWalletPageView,
    "WTWalletPageViewCount": wTWalletPageViewCount_1.WTWalletPageViewCount,
    "WTWalletPageViewGeoPoint": wTWalletPageViewGeoPoint_1.WTWalletPageViewGeoPoint,
    "WTWalletPassProvider": wTWalletPassProvider_1.WTWalletPassProvider,
    "WTWalletSectionAccess": wTWalletSectionAccess_1.WTWalletSectionAccess,
    "WTWalletSectionTopItem": wTWalletSectionTopItem_1.WTWalletSectionTopItem,
    "WTWalletSectionViews": wTWalletSectionViews_1.WTWalletSectionViews,
    "WTWebsiteWidget": wTWebsiteWidget_1.WTWebsiteWidget,
    "WTWebsiteWidgetEmbedders": wTWebsiteWidgetEmbedders_1.WTWebsiteWidgetEmbedders,
    "WTWebsiteWidgetOriginsUpdate": wTWebsiteWidgetOriginsUpdate_1.WTWebsiteWidgetOriginsUpdate,
    "WTWhatsAppInboundWebhook": wTWhatsAppInboundWebhook_1.WTWhatsAppInboundWebhook,
    "WTWhatsAppStatusCallback": wTWhatsAppStatusCallback_1.WTWhatsAppStatusCallback,
    "WalletConfiguration": walletConfiguration_1.WalletConfiguration,
    "WalletPageView": walletPageView_1.WalletPageView,
    "Webpage": webpage_1.Webpage,
    "WhatsNewArticle": whatsNewArticle_1.WhatsNewArticle,
    "WhatsNewStage": whatsNewStage_1.WhatsNewStage,
};
class ObjectSerializer {
    static findCorrectType(data, expectedType) {
        if (data == undefined) {
            return expectedType;
        }
        else if (primitives.indexOf(expectedType.toLowerCase()) !== -1) {
            return expectedType;
        }
        else if (expectedType === "Date") {
            return expectedType;
        }
        else {
            if (enumsMap[expectedType]) {
                return expectedType;
            }
            if (!typeMap[expectedType]) {
                return expectedType;
            }
            let discriminatorProperty = typeMap[expectedType].discriminator;
            if (discriminatorProperty == null) {
                return expectedType;
            }
            else {
                if (data[discriminatorProperty]) {
                    var discriminatorType = data[discriminatorProperty];
                    if (typeMap[discriminatorType]) {
                        return discriminatorType;
                    }
                    else {
                        return expectedType;
                    }
                }
                else {
                    return expectedType;
                }
            }
        }
    }
    static serialize(data, type) {
        if (data == undefined) {
            return data;
        }
        else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        }
        else if (type.lastIndexOf("Array<", 0) === 0) {
            let subType = type.replace("Array<", "");
            subType = subType.substring(0, subType.length - 1);
            let transformedData = [];
            for (let index = 0; index < data.length; index++) {
                let datum = data[index];
                transformedData.push(ObjectSerializer.serialize(datum, subType));
            }
            return transformedData;
        }
        else if (type === "Date") {
            return data.toISOString();
        }
        else {
            if (enumsMap[type]) {
                return data;
            }
            if (!typeMap[type]) {
                return data;
            }
            type = this.findCorrectType(data, type);
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            let instance = {};
            for (let index = 0; index < attributeTypes.length; index++) {
                let attributeType = attributeTypes[index];
                instance[attributeType.baseName] = ObjectSerializer.serialize(data[attributeType.name], attributeType.type);
            }
            return instance;
        }
    }
    static deserialize(data, type) {
        type = ObjectSerializer.findCorrectType(data, type);
        if (data == undefined) {
            return data;
        }
        else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        }
        else if (type.lastIndexOf("Array<", 0) === 0) {
            let subType = type.replace("Array<", "");
            subType = subType.substring(0, subType.length - 1);
            let transformedData = [];
            for (let index = 0; index < data.length; index++) {
                let datum = data[index];
                transformedData.push(ObjectSerializer.deserialize(datum, subType));
            }
            return transformedData;
        }
        else if (type === "Date") {
            return new Date(data);
        }
        else {
            if (enumsMap[type]) {
                return data;
            }
            if (!typeMap[type]) {
                return data;
            }
            let instance = new typeMap[type]();
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            for (let index = 0; index < attributeTypes.length; index++) {
                let attributeType = attributeTypes[index];
                instance[attributeType.name] = ObjectSerializer.deserialize(data[attributeType.baseName], attributeType.type);
            }
            return instance;
        }
    }
}
exports.ObjectSerializer = ObjectSerializer;
class HttpBasicAuth {
    constructor() {
        this.username = '';
        this.password = '';
    }
    applyToRequest(requestOptions) {
        requestOptions.auth = {
            username: this.username, password: this.password
        };
    }
}
exports.HttpBasicAuth = HttpBasicAuth;
class HttpBearerAuth {
    constructor() {
        this.accessToken = '';
    }
    applyToRequest(requestOptions) {
        if (requestOptions && requestOptions.headers) {
            const accessToken = typeof this.accessToken === 'function'
                ? this.accessToken()
                : this.accessToken;
            requestOptions.headers["Authorization"] = "Bearer " + accessToken;
        }
    }
}
exports.HttpBearerAuth = HttpBearerAuth;
class ApiKeyAuth {
    constructor(location, paramName) {
        this.location = location;
        this.paramName = paramName;
        this.apiKey = '';
    }
    applyToRequest(requestOptions) {
        if (this.location == "query") {
            requestOptions.qs[this.paramName] = this.apiKey;
        }
        else if (this.location == "header" && requestOptions && requestOptions.headers) {
            requestOptions.headers[this.paramName] = this.apiKey;
        }
        else if (this.location == 'cookie' && requestOptions && requestOptions.headers) {
            if (requestOptions.headers['Cookie']) {
                requestOptions.headers['Cookie'] += '; ' + this.paramName + '=' + encodeURIComponent(this.apiKey);
            }
            else {
                requestOptions.headers['Cookie'] = this.paramName + '=' + encodeURIComponent(this.apiKey);
            }
        }
    }
}
exports.ApiKeyAuth = ApiKeyAuth;
class OAuth {
    constructor() {
        this.accessToken = '';
    }
    applyToRequest(requestOptions) {
        if (requestOptions && requestOptions.headers) {
            requestOptions.headers["Authorization"] = "Bearer " + this.accessToken;
        }
    }
}
exports.OAuth = OAuth;
class VoidAuth {
    constructor() {
        this.username = '';
        this.password = '';
    }
    applyToRequest(_) {
    }
}
exports.VoidAuth = VoidAuth;
//# sourceMappingURL=models.js.map