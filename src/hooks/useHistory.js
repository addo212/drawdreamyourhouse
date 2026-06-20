import { useReducer, useCallback } from "react";

// Riwayat undo/redo sederhana berbasis past/present/future.
function reducer(state, action) {
  switch (action.type) {
    case "set": {
      const next =
        typeof action.value === "function"
          ? action.value(state.present)
          : action.value;
      if (next === state.present) return state;
      return { past: [...state.past, state.present], present: next, future: [] };
    }
    case "undo": {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future],
      };
    }
    case "redo": {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        past: [...state.past, state.present],
        present: next,
        future: state.future.slice(1),
      };
    }
    case "reset":
      return { past: [], present: action.value, future: [] };
    default:
      return state;
  }
}

export function useHistory(initial) {
  const [state, dispatch] = useReducer(reducer, {
    past: [],
    present: initial,
    future: [],
  });

  const setPlan = useCallback((value) => dispatch({ type: "set", value }), []);
  const undo = useCallback(() => dispatch({ type: "undo" }), []);
  const redo = useCallback(() => dispatch({ type: "redo" }), []);
  const reset = useCallback((value) => dispatch({ type: "reset", value }), []);

  return {
    plan: state.present,
    setPlan,
    undo,
    redo,
    reset,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
  };
}
