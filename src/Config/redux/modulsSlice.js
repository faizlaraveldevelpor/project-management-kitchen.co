import { createSlice } from"@reduxjs/toolkit"

let ModelsSlice=createSlice({
    name:"ModelsSlice",
    initialState:{
        FeaturesCreateInitialState:false,
        createBoardInitalState:false
    },
    reducers:{
        FeaturesCreateModuleFnc:(state,actions)=>{
       state.FeaturesCreateInitialState=actions.payload
        },
        CreateBoardFnc:(state,actions)=>{
            console.log(actions);
            
         state.createBoardInitalState=actions.payload
        }
    }
})
export default ModelsSlice.reducer
export let {FeaturesCreateModuleFnc,CreateBoardFnc}=ModelsSlice.actions