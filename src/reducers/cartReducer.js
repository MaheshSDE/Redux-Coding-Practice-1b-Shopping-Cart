const initialState = {
  items: 0,
}

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: state.items + 1,
      }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items > 0 ? state.items - 1 : state.items,
      }
    default:
      return state
  }
}

export default cartReducer
