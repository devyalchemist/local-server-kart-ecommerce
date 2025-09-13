const initialState = {
    username: "",
    password: "",
    fullName: "", 
    id: ""
}

const userSlice = {
    initialState, 
    name: "user",
    reducers: {
        updateUserName(state, action){
            state.username = action.payload
        }
    }
}