"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useProAccess } from "@/components/providers/pro-access-provider";

export interface ProSkillPayload {
  /** Compiled MDX body for the page. */
  code: string;
  /** The installable SKILL.md file. */
  raw: string;
  /** Short-lived install token for the `curl | sh` command. */
  token: string;
  /** Unix seconds. */
  expiresAt: number;
}

export type ProSkillState =
  | { status: "locked" }
  | { status: "loading" }
  | { status: "ready"; data: ProSkillPayload }
  | { status: "error"; message: string; reason: ProSkillErrorReason };

/** Why the skill couldn't load; from the API, never parsed from text. */
export type ProSkillErrorReason =
  | "signin"
  | "no_plan"
  | "unavailable"
  | "network";

class ProSkillError extends Error {
  constructor(
    message: string,
    readonly reason: ProSkillErrorReason,
  ) {
    super(message);
  }
}

// One request per skill per page session, shared by the install bar and the
// body, so both unlock together without a second round trip.
const cache = new Map<string, ProSkillPayload>();
const inflight = new Map<string, Promise<ProSkillPayload>>();

/** Refetch this long before the install token expires. */
const REFRESH_EARLY_S = 90;

function fresh(data: ProSkillPayload | undefined): data is ProSkillPayload {
  return !!data && data.expiresAt - REFRESH_EARLY_S > Date.now() / 1000;
}

function fetchSkill(
  slug: string,
  getToken: () => Promise<string | null>,
): Promise<ProSkillPayload> {
  const cached = cache.get(slug);
  if (fresh(cached)) return Promise.resolve(cached);

  let request = inflight.get(slug);
  if (!request) {
    request = (async () => {
      const token = await getToken();
      const response = await fetch(`/api/pro/skills/${slug}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        cache: "no-store",
      });
      const data = (await response
        .json()
        .catch(() => ({}))) as Partial<ProSkillPayload> & {
        message?: string;
        error?: string;
        reason?: ProSkillErrorReason;
      };
      if (!response.ok || !data.code || !data.raw || !data.token) {
        throw new ProSkillError(
          data.message ?? data.error ?? "Couldn't load the skill.",
          data.reason ?? "network",
        );
      }
      const payload = data as ProSkillPayload;
      cache.set(slug, payload);
      return payload;
    })();
    inflight.set(slug, request);
    void request.finally(() => inflight.delete(slug)).catch(() => {});
  }
  return request;
}

/**
 * The full skill for signed-in Pro customers, or "locked" for everyone else.
 * Keeps the install token fresh while the page stays open.
 */
export function useProSkill(
  slug: string,
  /** False for free skills: nothing to fetch, the page already has it. */
  enabled = true,
): {
  state: ProSkillState;
  retry: () => void;
} {
  const { user, entitled, loading, getToken } = useProAccess();
  const uid = user?.uid ?? null;
  const [state, setState] = useState<ProSkillState>(() => {
    const cached = cache.get(slug);
    return fresh(cached)
      ? { status: "ready", data: cached }
      : { status: "loading" };
  });

  const load = useCallback(() => {
    fetchSkill(slug, getToken).then(
      (data) => setState({ status: "ready", data }),
      (error: unknown) =>
        // A failed background refresh keeps the page the reader already has.
        setState((s) =>
          s.status === "ready"
            ? s
            : {
                status: "error",
                message:
                  error instanceof Error
                    ? error.message
                    : "Couldn't load the skill.",
                reason:
                  error instanceof ProSkillError ? error.reason : "network",
              },
        ),
    );
  }, [getToken, slug]);

  // The cache belongs to whoever is signed in: drop it when that changes.
  const lastUid = useRef(uid);
  useEffect(() => {
    if (lastUid.current === uid) return;
    lastUid.current = uid;
    cache.clear();
    inflight.clear();
  }, [uid]);

  useEffect(() => {
    if (!enabled) return;
    if (loading) {
      setState((s) => (s.status === "ready" ? s : { status: "loading" }));
      return;
    }
    if (!entitled) {
      setState({ status: "locked" });
      return;
    }
    load();
  }, [enabled, entitled, load, loading]);

  // Renew the install token shortly before it expires.
  useEffect(() => {
    if (state.status !== "ready") return;
    const ms = (state.data.expiresAt - REFRESH_EARLY_S) * 1000 - Date.now();
    const id = window.setTimeout(load, Math.max(ms, 5_000));
    return () => window.clearTimeout(id);
  }, [load, state]);

  return { state, retry: load };
}
