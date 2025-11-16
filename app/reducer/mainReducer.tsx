import React from 'react'

interface MainState {
  openSubMenu: string | null;
  currentPath: string;
}

type MainAction =
  | { type: "TOGGLE_SUBMENU"; payload: string }
  | { type: "SET_PATH"; payload: string };

function mainReducer(state:MainState, action:MainAction) {
  switch (action.type){

    case "TOGGLE_SUBMENU":
        return {
            ...state,
            openSubMenu: state.openSubMenu === action.payload ? null : action.payload
        }
    case "SET_PATH":
        return {
            ...state,
            currentPath: action.payload
        }
    default:
        return state
  }
}

export default mainReducer