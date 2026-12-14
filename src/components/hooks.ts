"use client";

import { useSyncExternalStore } from "react";
import { dictionaries, type Key } from "@/lib/i18n";
import { preferences } from "@/lib/preferences";
import { crmStore } from "@/lib/store";

export function useCrm() {
  const state = useSyncExternalStore(crmStore.subscribe, crmStore.getSnapshot, crmStore.getServerSnapshot);
  return { state, dispatch: crmStore.dispatch };
}

export function usePreferences() {
  const value = useSyncExternalStore(preferences.subscribe, preferences.getSnapshot, preferences.getServerSnapshot);
  const t = (key: Key) => dictionaries[value.lang][key];
  return { ...value, t, set: preferences.set };
}

const never = () => () => {};

/** Today as `YYYY-MM-DD`. Empty on the server so both renders match. */
export function useToday(): string {
  return useSyncExternalStore(never, () => new Date().toLocaleDateString("en-CA"), () => "");
}
