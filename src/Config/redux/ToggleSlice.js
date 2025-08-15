import { createSlice } from"@reduxjs/toolkit"

let ToggleSlice=createSlice({
    name:"ToggleSlice",
    initialState:{
     Board_Table_Calender_Toggle_initialState:"Board",
     dueDateCalanderToggle:false,
     editText_InitialState:null,
     Rigth_Side_home_Page_Toggle_Initial_State:false
    },
    reducers:{
       Board_Table_Calender_Toggle_fnc:(state,actions)=>{
        console.log(state?.Board_Table_Calender_Toggle_initialState);
        
       state.Board_Table_Calender_Toggle_initialState=actions.payload
       },
       dueDateCalanderToggleFnc:(state,actions)=>{
       state.dueDateCalanderToggle=actions.payload
       console.log(state?.dueDateCalanderToggle);
       
       },
       editTextFnc:(state,actions)=>{
       state.editText_InitialState=actions.payload
       },
       Rigth_Side_home_Page_Toggle:(state,actions)=>{
       state.Rigth_Side_home_Page_Toggle_Initial_State=!state.Rigth_Side_home_Page_Toggle_Initial_State
       }
    }
})
export default ToggleSlice.reducer
export let {Board_Table_Calender_Toggle_fnc,Tag_toggle_fnc,dueDateCalanderToggleFnc,editTextFnc,Rigth_Side_home_Page_Toggle}=ToggleSlice.actions