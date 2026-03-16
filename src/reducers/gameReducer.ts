export type Phase = "idle" | "dragging" | "weighing" | "returning" | "input" | "showing-result" | "done";

export interface GameState {
  phase: Phase;
  activeId: number | null;
  answers: Record<number, number>;
  completed: Set<number>;
}

export type GameAction =
  | { type: "START_DRAG"; id: number }
  | { type: "CANCEL_DRAG" }
  | { type: "DROP" }
  | { type: "WEIGHING_DONE" }
  | { type: "RETURNED" }
  | { type: "SUBMIT"; answer: number }
  | { type: "RESULT_SHOWN"; total: number }
  | { type: "RESET" };

export const initialGameState: GameState = {
  phase: "idle",
  activeId: null,
  answers: {},
  completed: new Set(),
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START_DRAG":
      if (state.phase !== "idle" || state.completed.has(action.id)) return state;
      return { ...state, phase: "dragging", activeId: action.id };

    case "CANCEL_DRAG":
      if (state.phase !== "dragging") return state;
      return { ...state, phase: "idle", activeId: null };

    case "DROP":
      if (state.phase !== "dragging") return state;
      return { ...state, phase: "weighing" };

    case "WEIGHING_DONE":
      if (state.phase !== "weighing") return state;
      return { ...state, phase: "returning" };

    case "RETURNED":
      if (state.phase !== "returning") return state;
      return { ...state, phase: "input" };

    case "SUBMIT": {
      if (state.phase !== "input" || state.activeId === null) return state;
      return {
        ...state,
        phase: "showing-result",
        answers: { ...state.answers, [state.activeId]: action.answer },
      };
    }

    case "RESULT_SHOWN": {
      if (state.phase !== "showing-result" || state.activeId === null) return state;
      const next = new Set(state.completed);
      next.add(state.activeId);
      return {
        ...state,
        phase: next.size === action.total ? "done" : "idle",
        activeId: null,
        completed: next,
      };
    }

    case "RESET":
      return initialGameState;

    default:
      return state;
  }
}
