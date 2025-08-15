import {configureStore} from '@reduxjs/toolkit'
import { UserApi } from './api'
import ModelsSlice from './modulsSlice'
import UserSlice from './UserSlice'
import ToggleSlice from './ToggleSlice'
export let store=configureStore({
    reducer:{
        ModelsSlice:ModelsSlice,
        UserSlice:UserSlice,
        ToggleSlice:ToggleSlice,
    [UserApi.reducerPath]:UserApi.reducer
    },
     middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(UserApi.middleware),
})