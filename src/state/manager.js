/*
    This is the state management module for the entire app.
    it saves current state of the application.
    retrieves and updates the state as needed whenever user .
    extends from state.js
 */

import { AppState } from "./state";

const stateManager = new AppState();

export default stateManager;