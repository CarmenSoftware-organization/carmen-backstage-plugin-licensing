/**
 * English strings this plugin owns. Merged into the core catalog by `src/plugins/translations.ts`,
 * so the keys (and `t('…')` calls) stay exactly as they were before the split.
 */
export const en = {
  pages: {
    subscriptions: {
      // ทูลทิปของการ์ดสรุปที่กดไม่ได้ชั่วคราว — buildAdvance เมิน `states` ทั้งหมดเมื่อ
      // expiringSoon เปิดอยู่ ตัวกรองสถานะจึงต้องบอกว่าทำไมกดไม่ได้ ไม่ใช่กดแล้วเงียบ
      clearExpiringSoonFirst: 'Turn off "Expiring soon" to filter by state',
      notMigratedToGroups: 'This contract still holds {{count}} {{count#feature|features}} directly and no module yet. Picking a module replaces them.',
      noGroupsAvailable: 'No licence modules exist yet. Create one in',
      groupsSelectedSummary: '{{groups}} modules selected · {{features}} features in total',
      manageGroups: 'Manage modules',
      interfaceGroupLeftover:
        'Interface module still on this contract — must move to an interface license; remove it here',
      removeLeftoverGroup: 'Remove',
      purchasedGroups: 'Purchased modules',
      groupEntitlementsForBu: 'Licence modules granted to {{name}}',
      // --- authored English for strings that existed only in Thai ---
      // `clearSearch` and `selectedCount` were dropped from this object (fix round 1):
      // both duplicated an existing common.* key's English exactly while carrying different
      // Thai ('ล้างการค้นหา' vs common.clearSearch's 'ล้างคำค้นหา'; '{{count}} รายการที่เลือก' vs
      // common.state.nSelected's 'เลือกแล้ว {{count}} รายการ'). Task 4 binds this screen's
      // search-clear button to common.clearSearch and its selected-count line to
      // common.state.nSelected — so the Subscription screens' Thai wording moves to the
      // app-wide phrasing instead of keeping its own. If you're looking for either key here,
      // it isn't page-local; use the common.* one.
      //
      // `seats` was dropped the same way (slice 3b Task 1 fix round 1): it recurred in
      // 3+ files across 2 slices (here, SubscriptionForm.tsx, SeatsCard.tsx x2, and three
      // pages.licenses files), past the phase-2 promote-to-common threshold — moved to
      // common.field.seats verbatim (same English, same Thai). Call sites here now bind
      // common.field.seats.
      detailsTitle: 'Subscription details',
      // --- create branch (`/licenses/subscriptions/new`) ---
      issuedTo: 'Issued to',
      issuedToNote: 'A subscription belongs to one business unit, and cannot be moved to another later.',
      contractPeriod: 'Contract period',
      contractPeriodNote: 'Both dates are covered days — a term that starts on 1 Jan and runs a year ends on 31 Dec.',
      commonTerms: 'Common terms',
      // The month-end calendar replaced the old 1/2/3-year presets: these contracts end on a
      // month boundary, so the end date is picked, not computed from a length.
      pickStartDateFirst: 'Pick a start date to choose an end of month',
      // One number per sentence, never a translated fragment dropped into a translated frame.
      coversOneYear: 'Covers 1 year',
      coversYears: 'Covers {{count}} {{count#year|years}}',
      coversOneMonth: 'Covers 1 month',
      coversMonths: 'Covers {{count}} {{count#month|months}}',
      coversOneDay: 'Covers 1 day',
      coversDays: 'Covers {{count}} {{count#day|days}}',
      coversMonthsAndDays: 'Covers {{months}} months and {{days}} days',
      // เศษ 1 วันเคยอ่านว่า "and 1 days" — คำเดียวที่ต้องแยกกิ่ง ไม่ใช่ระบบ plural ทั้งชุด
      coversMonthsAndOneDay: 'Covers {{months}} months and 1 day',
      coversYearsAndDays: 'Covers {{years}} years and {{days}} days',
      coversYearsAndOneDay: 'Covers {{years}} years and 1 day',
      draftPlateAria: 'The subscription about to be created',
      noBusinessUnitYet: 'No business unit picked yet',
      noClusterYet: 'No cluster picked yet',
      noPeriodYet: 'No period yet',
      willBeCreatedAs: 'Will be created as',
      groupsNextStep: 'Modules are picked once the contract exists.',
      purchasedModules: 'Purchased modules',
      searchNumber: 'Search subscription numbers...',
      clearClusterFilter: 'Clear cluster filter',

      // FeatureSelectionCard
      featuresLoadFailed: "Couldn't load the feature list",
      featuresLoadFailedHint: "Features can't be edited right now. Try again.",
      featuresLoading: 'Loading features…',
      unrecognisedDisabled: 'Unrecognised (disabled) ({{count}})',
      removeUnrecognised: 'Remove unrecognised feature {{key}}',
      disabledStillAttached: 'These features are disabled system-wide but are still attached to this subscription.',
      disabledMustRemove: 'These features are disabled system-wide — remove them before the subscription\'s features can be saved.',
      // Split rather than one key with a fallback param (fix round 2): the source's
      // fallback branch interpolates a Thai word into a Thai sentence — a translated
      // value into a translated frame, the exact shape this project banned after
      // summarizeBulk. Two whole sentences instead.
      noFeaturesAssignedToBu: 'No features assigned to {{bu}} yet',
      noFeaturesAssignedToThis: 'No features assigned to this subscription yet',
      searchFeaturesPlaceholder: 'Search feature areas or features...',
      searchFeatures: 'Search features',
      noFeaturesDefined: 'No features defined in the system yet',
      noFeaturesMatch: 'No features match “{{query}}”',
      collapseAll: 'Collapse all',
      expandAll: 'Expand all',
      clearAllIn: 'Clear all in {{module}}',
      selectAllIn: 'Select all in {{module}}',
      none: 'None',

      // SeatsCard
      seatsPoolDescription: 'Seat pool shared across every business unit in this cluster',
      pendingCount: '{{count}} pending',
      upTo: ' → up to {{projected}}/{{cap}}',
      noBusinessUnitLinked: "This subscription isn't linked to any business unit",
      purchasedCount: '{{count}} purchased',
      capEditedOnBuPage: 'The cap is edited on the business unit page',
      editCap: 'Edit cap',
      seatsPoolNote: 'Seats are a cluster-wide pool — business units outside this subscription contribute to it too, so the purchased count above need not equal the total cap ({{cap}}).',

      // SubscriptionInfoCard
      selectClusterFirst: 'Select a cluster first',
      clusterHasNoBu: 'This cluster has no business units — create one before issuing a subscription',
      numberAutoAssigned: 'A number is assigned automatically on save',

      // Task 2 (SubscriptionTable page-local additions below).
      subtitle: 'Manage cluster license subscriptions, seat pools, and feature entitlements.',
      addSubscription: 'Add Subscription',
      loading: 'Loading subscriptions',
      loadingEllipsis: 'Loading subscriptions...',
      loadFailedPrefix: 'Failed to load subscriptions: ',
      summaryLoadFailed: 'Failed to load subscription summary.',
      emptyTitle: 'No subscriptions yet',
      emptyDescription: 'Get started by creating your first subscription for a cluster.',
      filterDescription: 'Filter subscriptions by state, cluster, and expiry',
      allClusters: 'All clusters',
      lockedToActive: 'Locked to Active while showing subscriptions expiring soon.',
      // expiringSoon moved to common.state.expiringSoon (i18n phase-2 slice-3b Task 4 fix
      // round 1) — see the comment there.
      expiry: 'Expiry',
      // Bare column headers — distinct from entity.* (toast-safe nouns) and from
      // common.validation.subscriptionNumber/startDate/endDate (lowercase field-name
      // fallbacks used by validateField, a different register and different casing).
      // `subscription` itself moved to entity.subscription.title (Task 4 fix round 1) —
      // the rest of this group stays page-local.
      subscriptionNumber: 'Subscription Number',
      clusterCode: 'Cluster Code',
      businessUnitName: 'Business Unit Name',
      featureCount: 'Feature Count',
      featureGroups: 'Modules',
      period: 'Period',
      // "State" is deliberately not common.status.label ("Status") — review I1 in the
      // source: the badge and this filter/column both read the backend-computed `state`
      // field, never the raw `status`, and the two words must not collide on screen.
      state: 'State',
      // startDate/endDate dropped here (slice 3b Task 1 fix round 1): 3+ files across
      // 2 slices (here, SubscriptionInfoCard.tsx, and LicensePurchaseForm.tsx in
      // pages.licenses) — moved to common.field.startDate/endDate verbatim (same English,
      // same Thai). Call sites here now bind those. Not the same key as
      // common.validation.startDate/endDate ('Start date'/'End date', sentence case,
      // default field NAMES for validation messages) — see the comment at
      // common.field.startDate.
      seatsUsed: 'Seats Used',
      seatsCap: 'Seats Cap',

      // Task 3 (SubscriptionForm + SubscriptionInfoCard page-local additions below).
      loadingAria: 'Loading subscription',
      notFoundTitle: 'Subscription not found',
      notFoundDescription: "This subscription doesn't exist, or it may have been deleted. Check the link, or pick one from the subscription list.",
      backToSubscriptions: 'Back to subscriptions',
      createSubtitle: 'Create a new subscription for a cluster',
      createSubscription: 'Create Subscription',
      unnamedSubscription: '(unnamed subscription)',
      clusterSubtitle: 'Cluster: {{name}} ({{code}})',
      // Singular record-detail failure banners — distinct from the plural loadFailedPrefix
      // above (Task 2, the management page's list load). Same shape as broadcasts'
      // loadFailedPrefix/loadFailedDetail split: English differs by number, Thai does not
      // (Thai has no plural inflection) — see th.ts.
      loadFailedDetail: 'Failed to load subscription: ',
      createFailedPrefix: 'Failed to create subscription: ',
      saveFailedPrefix: 'Failed to save subscription: ',
      missingDocVersion: 'Missing doc_version for this record — reload the page and try again.',
      endDateAfterStart: 'End date must be after start date',
      // Split rather than one key with a fallback param, matching noFeaturesAssignedToBu/
      // ToThis above — two whole sentences, not one template with a translated fallback noun.
      featureEntitlementsForBu: 'Feature entitlements for {{code}}',
      featureEntitlementsGeneric: 'Feature entitlements for this contract',
      detailsDescription: 'Contract identity, period, and status',
      effectiveState: 'Effective state:',
      // แผ่นสัญญาที่ออกแล้ว (#231) — คู่กับ draftPlateAria ของใบร่าง
      issuedPlateAria: 'Issued subscription',
      noBusinessUnitOnRecord: 'No business unit on record',
      amendTitle: 'Amend contract',
      aiCreditsPerMonth: 'AI credits / month',
      aiCreditsPerMonthHint: 'Monthly quota for the business unit, reset on the 1st (Bangkok time). 0 means no monthly quota.',
      aiCreditsColumn: 'AI credits / month',
      amendDescription: 'An issued contract can change its period, status, and monthly AI credit quota.',
    },
    // Slice 3b (License Center, cluster license tables, the purchase form, and three
    // shared section cards — twelve files total). Catalog-only pass (Task 1): every key
    // below is seeded because its exact string recurs in MORE THAN ONE of those twelve
    // files — a later task binding any one of those files reuses the key here instead of
    // re-declaring it. A string that shows up in only one file stays out of this object;
    // that file's own task adds it page-locally.
    //
    // Reuse-checked first against common.*/entity.*/breadcrumb.*/error.* (exact value,
    // Thai read too) and toast.* composed with entity.* — every key below is what was
    // LEFT after that pass found no match. See task-1-report.md for the full reuse list
    // (e.g. 'No expiry' -> common.state.noExpiry, 'Status' -> common.status.label,
    // 'Active'/'Scheduled'/'Expired' -> common.status.*, 'Reference' -> common.field.reference,
    // 'Filters' -> common.label.filters, 'Cluster' -> common.label.cluster).
    licenseFeatures: {
      title: 'License Features',
      subtitle:
        'Choose which features can still be sold. The catalog itself is generated — only the state is yours to set.',
      key: 'Key',
      label: 'Name',
      module: 'Feature area',
      // ป้ายสั้นพอที่จะจบในบรรทัดเดียวของกลุ่มปุ่ม — คำอธิบายเต็มอยู่ใน *Hint ซึ่งเป็น title
      // ของแต่ละปุ่มอยู่แล้ว ป้ายยาว ("Closed to new sales") เคยทำให้กลุ่มปุ่มตัดสองบรรทัด
      // ในทุกแถวของ 76 แถว
      state: {
        active: 'Sellable',
        activeHint: 'Can be ticked into any module',
        inactive: 'Closed',
        inactiveHint:
          'Closed to new sales: modules that already hold it keep it; it cannot be added anywhere new',
        hide: 'Hidden',
        hideHint: 'Gone from the catalog entirely; keys already sold become orphans',
      },
      moduleFeatureCount: 'Features: {{count}}',
      moduleShowing: 'Showing {{shown}} of {{total}}',
      moduleClosedCount: 'closed {{count}}',
      moduleHiddenCount: 'hidden {{count}}',
      affectedBu: '{{count}} BU',
      // One/Many pairs: this catalog has no plural engine, so a count-noun that inflects
      // needs both forms and a ternary at the call site (same shape as pages.news.reachOne).
      affectedBuTooltipOne: 'In use by {{count}} business unit — it loses this menu if it is hidden',
      affectedBuTooltipMany: 'In use by {{count}} business units — they lose this menu if it is hidden',
      affectedBuHeader: 'Business units',
      stateSaved: 'State updated',
      hideConfirmTitle: 'Hide this feature?',
      hideConfirmDescriptionOne:
        '“{{label}}” will disappear from the menu for {{count}} business unit that holds it today, even if it already paid, and its users will no longer be able to open that page. This deletes nothing — set it back to Active and the menu returns within a minute.',
      hideConfirmDescriptionMany:
        '“{{label}}” will disappear from the menu for {{count}} business units that hold it today, including ones that already paid, and their users will no longer be able to open that page. This deletes nothing — set it back to Active and the menu returns within a minute.',
      hideConfirmDescendantsOne:
        'And because this feature has {{count}} feature nested under it, that one stops working too — even if it is still marked Active.',
      hideConfirmDescendantsMany:
        'And because this feature has {{count}} features nested under it, those stop working too — even the ones still marked Active.',
      hideConfirmAction: 'Hide it',
      filterAll: 'All states',
      searchPlaceholder: 'Search by key or name',
      emptyTitle: 'No features match',
      emptyDescription: 'Try a different search term or state filter.',
    },
    licenseCatalog: {
      title: 'License Catalog',
      tabBundles: 'Modules',
      tabFeatures: 'Features',
    },
    storageLicense: {
      default: 'Default ({{size}})',
      defaultNoSize: 'Default',
      inForce: 'In force',
      replaced: 'Replaced',
      busWithoutLicense: 'BUs without a licence',
      dbQuota: 'Database quota',
      fileQuota: 'Attachment quota',
      buCode: 'BU code',
      sourceColumn: 'Source',
      source: {
        intake: 'Intake',
        manual: 'Manual',
        migrated: 'Migrated',
      },
      issue: 'Issue storage licence',
      noneYet: 'No storage licences have been issued yet.',
      form: {
        newTitle: 'Issue storage licence',
        newSubtitle: 'Set the database and attachment quota for one business unit',
        businessUnit: 'Business unit',
        businessUnitPlaceholder: 'Choose a business unit',
        buRequired: 'Choose a business unit',
        dbQuotaGb: 'Database quota (GB)',
        fileQuotaGb: 'Attachment quota (GB)',
        blankHint: 'Blank = use the default ({{size}})',
        blankHintNoSize: 'Blank = use the default',
        quotaMin: 'Enter a number of at least 1 GB, or leave blank for the default',
        needOneFigure: 'Fill in at least one of the two quotas',
        fileRequired: 'Enter the attachment quota',
        referenceNo: 'Reference No.',
        note: 'Note',
        replacesNotice: 'Saving replaces {{number}}. It stops applying to this business unit immediately and is kept as history.',
        issueSubmit: 'Issue licence',
        planeTitle: 'Storage licence',
        licenceNumber: 'Licence number',
        replacedBanner: 'This licence was replaced by {{number}}. It is kept as history and can no longer be edited.',
        openReplacement: 'Open {{number}}',
        deleteAction: 'Delete licence',
        deleteInForceBody: 'This business unit goes back to the default quota. The previous licence is not restored. This cannot be undone.',
        deleteReplacedBody: 'This licence was already replaced, so deleting it only removes history. The quota of the business unit does not change.',
        buLookupFailed: 'Could not load the business unit name',
      },
    },
    licenseIntakes: {
      title: 'License Intakes',
      subtitle: 'Licence sales pushed by the license master, waiting to be bound to a business unit',
      searchPlaceholder: 'Search by sale id or AR number...',
      loadFailed: 'Failed to load license intakes: {{detail}}',
      loading: 'Loading...',
      loadingAria: 'Loading license intakes',
      emptyTitle: 'No license intakes',
      emptyDescription: 'Sales pushed by the license master will appear here.',
      summaryPending: 'Pending',
      summaryConfirmed: 'Confirmed',
      summaryRejected: 'Rejected',
      summaryAll: 'All',
      summaryLoadFailed: 'Failed to load intake totals',
      statusPending: 'Pending',
      statusConfirmed: 'Confirmed',
      statusRejected: 'Rejected',
      columnSaleId: 'Sale ID',
      columnArNumber: 'AR number',
      columnCustomer: 'Customer',
      columnSeats: 'Seats',
      columnModules: 'Modules',
      columnInterfaces: 'Interfaces',
      columnStorage: 'Storage',
      storageNotIncluded: 'Not included',
      columnAiCredit: 'AI credit',
      aiCreditNotIncluded: 'Not included',
      aiCreditMonthlyLabel: '{{count}} / month',
      aiCreditTopupLabel: 'Top-up {{count}}',
      storageDefault: 'Default',
      storageDefaultSized: 'Default ({{size}})',
      storageDbLabel: 'DB {{value}}',
      storageFileLabel: 'File {{value}}',
      overlapStorageReplace: 'Will replace {{number}} (DB {{db}} / File {{file}})',
      overlapStorageReplaceFileOnly: 'Will replace {{number}} (File {{file}})',
      columnPeriod: 'Period',
      columnReceived: 'Received',
      customerNotFound: 'AR not found',
      groupMissing: 'missing',
      groupMissingTitle: '{{code}} (group no longer exists)',
      soldTitle: 'Sold by the license master',
      note: 'Note',
      createCustomer: 'Create customer',
      overlapFlag: 'Overlaps',
      overlapLoadingAria: 'Loading existing licences',
      overlapLoadFailed: 'Failed to load existing licences: {{detail}}',
      overlapTitle: 'Existing licences of {{name}}',
      overlapWarning: 'Some existing licences overlap this sale period. If you confirm, the licences will stack during the overlap.',
      overlapSeats: 'Seat licences',
      overlapSubscriptions: 'Subscriptions',
      overlapInterfaces: 'Interface licences',
      overlapNone: 'None',
      overlapSeatCount: '{{count}} seats',
      rejectTitle: 'Reject this license intake',
      rejectDescription: 'The sale will be marked as rejected and no licence will be created. This cannot be undone.',
      rejectReasonLabel: 'Reason',
      rejectReasonRequired: 'A reason is required',
      rejectReasonTooLong: 'Reason must be at most {{max}} characters',
      rejectConfirm: 'Reject intake',
      singularTitle: 'License Intake',
      loadFailedOne: 'Failed to load license intake: {{detail}}',
      loadingOneAria: 'Loading license intake',
      notFoundTitle: 'License intake not found',
      notFoundDescription: 'This intake doesn\'t exist. Check the link, or pick one from the queue.',
      backToList: 'Back to license intakes',
      detailSubtitle: 'AR number {{ar}}',
      actionUncertain: 'No response from the server. The action may or may not have gone through; the page has been refreshed.',
      confirmedToast: 'Confirmed. Licences were issued to {{name}}',
      rejectedToast: 'License intake rejected',
      decisionTitle: 'Decision',
      decisionDescription: 'Pick the business unit this sale belongs to, review its existing licences, then confirm or reject.',
      targetBu: 'Business unit',
      noSuggested: 'No business unit is linked to this customer yet.',
      confirmButton: 'Confirm',
      rejectButton: 'Reject',
      confirmedTitle: 'Confirmed',
      confirmedBy: 'Confirmed by',
      confirmedAt: 'Confirmed at',
      overlapShown: 'Overlap warning shown',
      yes: 'Yes',
      no: 'No',
      producedTitle: 'Licences issued',
      producedSubscription: 'Subscription',
      producedSeat: 'Seat',
      producedInterface: 'Interface',
      producedStorage: 'Storage',
      producedAiCredit: 'AI credit',
      rejectedTitle: 'Rejected',
      rejectedBy: 'Rejected by',
      rejectedAt: 'Rejected at',
      confirmDialogTitle: 'Confirm this license intake',
      confirmDialogDescription: 'This will issue the sold licences to {{name}} ({{code}}). This cannot be undone.',
      confirmDialogStacking: 'Existing licences overlap this period, so they will stack during the overlap.',
    },
  },
};
