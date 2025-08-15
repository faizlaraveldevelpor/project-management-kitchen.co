import { createSlice } from"@reduxjs/toolkit"

let UserSlice=createSlice({
    name:"UserSlice",
    initialState:{
        LoginUserInitialState:null,
        IseditorOrAdmin_IntialState:false
    },
    reducers:{
        LoginUserFnc:(state,actions)=>{
       state.LoginUserInitialState=actions.payload
        },
        IseditorOrAdmin:(state,actions)=>{
        state.IseditorOrAdmin_IntialState=actions.payload
        }
    }
})
export default UserSlice.reducer
export let {LoginUserFnc,IseditorOrAdmin}=UserSlice.actions