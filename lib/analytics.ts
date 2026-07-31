export const analyticsEventNames = [
  "page_view",
  "menu_open",
  "project_view",
  "service_click",
  "method_view",
  "phone_click",
  "email_click",
  "form_open",
  "form_validation_error",
  "form_demo_complete",
  "form_submit_success",
  "form_submit_error",
  "guide_download",
  "consultation_click",
  "collaboration_click",
  "faq_open",
  "outbound_link",
] as const;

export type AnalyticsEventName = (typeof analyticsEventNames)[number];

export type AnalyticsParameters = Readonly<{
  page?: string;
  location?: string;
  destination?: string;
  project_slug?: string;
  article_slug?: string;
  service?: string;
  item_id?: string;
  asset?: string;
  error_type?: string;
  mode?: "demo" | "live";
}>;

export type SiteAnalyticsEvent = Readonly<{
  event: AnalyticsEventName;
  parameters: AnalyticsParameters;
  occurredAt: string;
}>;

type AnalyticsWindow = Window &
  typeof globalThis & {
    __siteAnalyticsQueue?: SiteAnalyticsEvent[];
  };

const allowedParameterKeys = new Set<keyof AnalyticsParameters>([
  "page",
  "location",
  "destination",
  "project_slug",
  "article_slug",
  "service",
  "item_id",
  "asset",
  "error_type",
  "mode",
]);
const allowedEventNames = new Set<string>(analyticsEventNames);

const maximumQueueLength = 100;
const maximumParameterLength = 120;

export function getAnalyticsPage(pathname: string) {
  const normalized = pathname.replace(/^\/+|\/+$/g, "");
  return normalized || "home";
}

function sanitizeParameters(parameters: AnalyticsParameters) {
  const safeParameters: Record<string, string> = {};

  for (const [key, value] of Object.entries(parameters)) {
    if (
      !allowedParameterKeys.has(key as keyof AnalyticsParameters) ||
      typeof value !== "string"
    ) {
      continue;
    }

    const normalized = value.trim().slice(0, maximumParameterLength);

    if (normalized) {
      safeParameters[key] = normalized;
    }
  }

  return safeParameters as AnalyticsParameters;
}

export function emitAnalyticsEvent(
  event: AnalyticsEventName,
  parameters: AnalyticsParameters = {},
) {
  if (typeof window === "undefined") {
    return null;
  }

  if (!allowedEventNames.has(event)) {
    return null;
  }

  const analyticsWindow = window as AnalyticsWindow;
  const page =
    parameters.page ?? getAnalyticsPage(window.location.pathname);
  const record: SiteAnalyticsEvent = {
    event,
    parameters: sanitizeParameters({ ...parameters, page }),
    occurredAt: new Date().toISOString(),
  };

  analyticsWindow.__siteAnalyticsQueue ??= [];
  analyticsWindow.__siteAnalyticsQueue.push(record);

  if (analyticsWindow.__siteAnalyticsQueue.length > maximumQueueLength) {
    analyticsWindow.__siteAnalyticsQueue.shift();
  }

  window.dispatchEvent(
    new CustomEvent<SiteAnalyticsEvent>("site:analytics", {
      detail: record,
    }),
  );

  if (process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "true") {
    document.documentElement.dataset.analyticsLastEvent = event;
    document.documentElement.dataset.analyticsEventCount = String(
      analyticsWindow.__siteAnalyticsQueue.length,
    );
    console.info("[analytics:debug]", record);
  }

  return record;
}
