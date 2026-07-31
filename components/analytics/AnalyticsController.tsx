"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import {
  type AnalyticsEventName,
  emitAnalyticsEvent,
  getAnalyticsPage,
} from "@/lib/analytics";

let lastTrackedPathname: string | null = null;

function getElementLocation(element: Element) {
  const explicitLocation =
    element instanceof HTMLElement
      ? element.dataset.analyticsLocation
      : undefined;

  if (explicitLocation) {
    return explicitLocation;
  }

  if (element.closest("header")) {
    return "header";
  }

  if (element.closest("footer")) {
    return "footer";
  }

  const section = element.closest<HTMLElement>("section[id], aside[id]");
  return section?.id || "content";
}

function getSafeDestination(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href");

  if (!href) {
    return undefined;
  }

  if (href.startsWith("mailto:")) {
    return "email";
  }

  if (href.startsWith("tel:")) {
    return "phone";
  }

  try {
    const url = new URL(href, window.location.origin);
    return url.origin === window.location.origin
      ? `${url.pathname}${url.hash}`
      : url.hostname;
  } catch {
    return undefined;
  }
}

function readExplicitEvent(element: HTMLElement) {
  return element.dataset.analyticsEvent as
    | AnalyticsEventName
    | undefined;
}

export function AnalyticsController() {
  const pathname = usePathname();

  useEffect(() => {
    if (lastTrackedPathname === pathname) {
      return;
    }

    lastTrackedPathname = pathname;
    const page = getAnalyticsPage(pathname);
    const projectMatch = pathname.match(/^\/progetti\/([^/]+)\/?$/);
    const articleMatch = pathname.match(/^\/journal\/([^/]+)\/?$/);

    emitAnalyticsEvent("page_view", {
      page,
      project_slug: projectMatch?.[1],
      article_slug: articleMatch?.[1],
    });

    if (projectMatch?.[1]) {
      emitAnalyticsEvent("project_view", {
        page,
        project_slug: projectMatch[1],
      });
    }
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) {
        return;
      }

      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");

      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute("href") ?? "";
      const location = getElementLocation(anchor);
      const destination = getSafeDestination(anchor);
      const explicitEvent = readExplicitEvent(anchor);

      if (explicitEvent) {
        emitAnalyticsEvent(explicitEvent, {
          location,
          destination,
          item_id: anchor.dataset.analyticsId,
          service: anchor.dataset.analyticsService,
          asset: anchor.dataset.analyticsAsset,
        });
        return;
      }

      if (href.startsWith("mailto:")) {
        emitAnalyticsEvent("email_click", { location, destination });
        return;
      }

      if (href.startsWith("tel:")) {
        emitAnalyticsEvent("phone_click", { location, destination });
        return;
      }

      try {
        const url = new URL(href, window.location.origin);

        if (url.origin !== window.location.origin) {
          emitAnalyticsEvent("outbound_link", {
            location,
            destination: url.hostname,
          });
          return;
        }

        if (url.pathname.replace(/\/$/, "") === "/contatti") {
          emitAnalyticsEvent("consultation_click", {
            location,
            destination: "/contatti/",
          });
          return;
        }

        if (
          url.pathname.replace(/\/$/, "") === "/servizi" &&
          url.hash
        ) {
          emitAnalyticsEvent("service_click", {
            location,
            destination: `${url.pathname}${url.hash}`,
            service: url.hash.slice(1),
          });
        }
      } catch {
        return;
      }
    }

    function handleToggle(event: Event) {
      if (
        !(event.target instanceof HTMLDetailsElement) ||
        !event.target.open ||
        readExplicitEvent(event.target) !== "faq_open"
      ) {
        return;
      }

      emitAnalyticsEvent("faq_open", {
        location: getElementLocation(event.target),
        item_id: event.target.dataset.analyticsId,
      });
    }

    document.addEventListener("click", handleClick);
    document.addEventListener("toggle", handleToggle, true);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("toggle", handleToggle, true);
    };
  }, []);

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-analytics-view]"),
    ).filter((element) => element.dataset.analyticsViewed !== "true");

    if (!targets.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) {
            continue;
          }

          const element = entry.target as HTMLElement;
          const event = element.dataset.analyticsView as
            | AnalyticsEventName
            | undefined;

          if (event) {
            emitAnalyticsEvent(event, {
              location: getElementLocation(element),
              item_id: element.dataset.analyticsId,
            });
          }

          element.dataset.analyticsViewed = "true";
          observer.unobserve(element);
        }
      },
      { threshold: 0.5 },
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
