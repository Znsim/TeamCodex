"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { defaultParticipants, defaultSettings } from "./demo-data";
import { createMatchingResult } from "./matching";
import type {
  HackathonSettings,
  HackathonState,
  MatchingCriteria,
  MatchingResult,
  Participant
} from "./types";

const STORAGE_KEY = "teammatching-claw-state-v1";

function initialState(): HackathonState {
  return {
    settings: defaultSettings,
    participants: defaultParticipants,
    result: null,
    lastSubmittedId: null
  };
}

function safeReadState(): HackathonState {
  if (typeof window === "undefined") {
    return initialState();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return initialState();
  }

  try {
    const parsed = JSON.parse(raw) as Partial<HackathonState>;
    return {
      settings: { ...defaultSettings, ...parsed.settings },
      participants:
        Array.isArray(parsed.participants) && parsed.participants.length > 0
          ? parsed.participants
          : defaultParticipants,
      result: parsed.result ?? null,
      lastSubmittedId: parsed.lastSubmittedId ?? null
    };
  } catch {
    return initialState();
  }
}

function saveState(state: HackathonState) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function useHackathonState() {
  const [state, setState] = useState<HackathonState>(() => initialState());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setState(safeReadState());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      saveState(state);
    }
  }, [loaded, state]);

  const updateSettings = useCallback((patch: Partial<HackathonSettings>) => {
    setState((current) => ({
      ...current,
      settings: {
        ...current.settings,
        ...patch,
        teamSize: Math.min(8, Math.max(2, patch.teamSize ?? current.settings.teamSize)),
        targetParticipants: Math.min(
          300,
          Math.max(1, patch.targetParticipants ?? current.settings.targetParticipants)
        )
      },
      result: null
    }));
  }, []);

  const setCriteria = useCallback(
    (criteria: MatchingCriteria) => updateSettings({ criteria }),
    [updateSettings]
  );

  const addParticipant = useCallback((participant: Omit<Participant, "id" | "joinedAt">) => {
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `p-${Date.now()}`;
    const completed: Participant = {
      ...participant,
      id,
      joinedAt: new Date().toISOString()
    };

    setState((current) => ({
      ...current,
      participants: [completed, ...current.participants],
      lastSubmittedId: id,
      result: null
    }));

    return completed;
  }, []);

  const runMatching = useCallback((): MatchingResult => {
    const nextResult = createMatchingResult(state.participants, state.settings);
    setState((current) => {
      return {
        ...current,
        result: nextResult
      };
    });

    return nextResult;
  }, [state.participants, state.settings]);

  const ensureResult = useCallback(() => {
    if (state.result) {
      return state.result;
    }
    return runMatching();
  }, [runMatching, state.result]);

  const resetDemo = useCallback(() => {
    const reset = initialState();
    setState(reset);
    saveState(reset);
  }, []);

  const lastSubmitted = useMemo(() => {
    if (!state.lastSubmittedId) {
      return null;
    }
    return state.participants.find((participant) => participant.id === state.lastSubmittedId) ?? null;
  }, [state.lastSubmittedId, state.participants]);

  return {
    ...state,
    loaded,
    lastSubmitted,
    updateSettings,
    setCriteria,
    addParticipant,
    runMatching,
    ensureResult,
    resetDemo
  };
}
