import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
	reducer: {
		user: accountReducer,
		customer: customerReducer,
	},
});

//older declaration of the store:
// const rootReducer = combineReducers({
// 	account: accountReducer,
// 	customer: customerReducer,
// });

// const store = createStore(
// 	rootReducer,
// 	composeWithDevTools(applyMiddleware(thunk))
// );

export default store;
