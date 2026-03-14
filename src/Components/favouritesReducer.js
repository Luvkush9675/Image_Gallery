export function favReducer(state, action) {

  switch (action.type) {

    case "toggle": {

      const exists = state.some((item) => item.id === action.payload.id);

      const updated = exists
        ? state.filter((item) => item.id !== action.payload.id)
        : [...state, action.payload];

      localStorage.setItem("favourites", JSON.stringify(updated));

      return updated;
    }

    default:
      return state;
  }
}