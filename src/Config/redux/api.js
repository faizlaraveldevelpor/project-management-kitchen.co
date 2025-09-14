import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const UserApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/api/' }),
  tagTypes:["todos"],
  endpoints: (build) => ({
    RegisterUser: build.mutation({
      query: (data) => ({
        url:`register`,
        method:"POST",
        body:data
      }),
    }),
    LoginUser: build.mutation({
      query: (data) => ({
        url:`login`,
        method:"POST",
        body:data
      }),
    }),
    WorkSpacecreate: build.mutation({
      query: (data) => ({
        url:`createworkspace`,
        method:"POST",
        body:data
      }),
    }),
    CreateBoard: build.mutation({
      query: (data) => ({
        url:`createboard`,
        method:"POST",
        body:data
      }),
    }),
    WorkSpaceGet: build.query({
      query: (data) => ({
        url:`getworkspace`,
        method:"GET",
        
      }),
    }),
    CreateBoard: build.mutation({
      query: (data) => ({
        url:`createboard`,
        method:"POST",
        body:data
        
      }),
    }),
    GetBoard: build.mutation({
      query: (id) => ({
        url:`getboards`,
        method:"POST",
        body:id
        
      }),
    }),
    CreateTodo: build.mutation({
      query: (data) => ({
        url:`createboardtodo`,
        method:"POST",
        body:data
        
      }),
      invalidatesTags:["todos"]
    }),
    getTodos: build.mutation({
      query: (data) => ({
        url:`gettodo`,
        method:"POST",
        body:data
        
      }),
      invalidatesTags:["todos"]
    }),
    CreateTaskName: build.mutation({
      query: (data) => ({
        url:`createboardtaskname`,
        method:"POST",
        body:data
        
      }),
      invalidatesTags:["todos"]
    }),
    getTaskName: build.mutation({
      query: (data) => ({
        url:`gettaskname`,
        method:"POST",
        body:data
        
      }),
      invalidatesTags:["todos"]
    }),
    CreateProcess: build.mutation({
      query: (data) => ({
        url:`createboardprocess`,
        method:"POST",
        body:data
        
      }),
      invalidatesTags:["todos"]
    }),
    getProcess: build.mutation({
      query: (data) => ({
        url:`getprocess`,
        method:"POST",
        body:data
        
      }),
      invalidatesTags:["todos"]
    }),
    CreateDone: build.mutation({
      query: (data) => ({
        url:`boarddone`,
        method:"POST",
        body:data
        
      }),
      invalidatesTags:["todos"]
    }),
    getDone: build.mutation({
      query: (data) => ({
        url:`getdone`,
        method:"POST",
        body:data
        
      }),
      invalidatesTags:["todos"]
    }),
    AddLabels: build.mutation({
      query: (data) => ({
        url:`addlabelstaskname`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    DeleteLabels: build.mutation({
      query: (data) => ({
        url:`deletelabeltaskname`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    AddTodoLabel: build.mutation({
      query: (data) => ({
        url:`addtodolabel`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    deleteTodoLabel: build.mutation({
      query: (data) => ({
        url:`deletetodolabel`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    addprocessLabel: build.mutation(
      {
      query: (data) => (
        console.log(data)
        ,{
        url:`addprocesslabel`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    deleteProcessLabel: build.mutation({
      query: (data) => ({
        url:`deletlabelprocess`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    AddDoneLabel: build.mutation({
      query: (data) => ({
        url:`addlabeldone`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    DelteDoneLabel: build.mutation({
      query: (data) => ({
        url:`deletelabeldone`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    TasknameUpdate: build.mutation({
      query: (data) => ({
        url:`boardtasknameupdate`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    TodoUpdate: build.mutation({
      query: (data) => ({
        url:`boardtodoupdate`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    ProcessUpdate: build.mutation({
      query: (data) => ({
        url:`boardprocessupdate`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    DoneUpdate: build.mutation({
      query: (data) => ({
        url:`boarddoneupdate`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    DeleteTaskname: build.mutation({
      query: (data) => ({
        url:`boardtasknamedelete`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    DeleteTodo: build.mutation({
      query: (data) => ({
        url:`boardtododelete`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    DeleteProcess: build.mutation({
      query: (data) => ({
        url:`boardprocessdelete`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    DeleteDone: build.mutation({
      query: (data) => ({
        url:`boarddonedelete`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    LogoutUser: build.mutation({
      query: (data) => ({
        url:`logout`,
        method:"POST",
        
        
      }),
      
    }),
    SendEmailForAddMember: build.mutation({
      query: (data) => ({
        url:`sendemailaddmembers`,
        method:"POST",
        body:data
        
      }),
      
    }),
    AddEditororViewer: build.mutation({
      query: (data) => ({
        url:`addeditororviewer`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    GetBoardmember: build.mutation({
      query: (data) => ({
        url:`getboardmember`,
        method:"POST",
        body:data
        
      }),
      
    }),
    DeleteBoardmember: build.mutation({
      query: (data) => ({
        url:`deleteboardmember`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    DeleteBoard: build.mutation({
      query: (data) => ({
        url:`boarddelete`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    BoardNameChange: build.mutation({
      query: (data) => ({
        url:`boardnamechange`,
        method:"POST",
        body:data
        
      }),
      
    }),
    Createdocoment: build.mutation({
      query: (data) => ({
        url:`docomentcreate`,
        method:"POST",
        body:data
        
      }),
      
    }),
    RecentItems: build.query({
      query: (data) => ({
        url:`recentitems`,
        method:"GET",
        body:data
        
      }),
      
    }),
    UpdateDocoment: build.mutation({
      query: (data) => (
        console.log(data)
        ,{
        url:`docomentupdate`,
        method:"PUT",
        body:(data)
        
      }),
      
    }),
    GetDocoment: build.mutation({
      query: (data) => (
        console.log(data)
        ,{
        url:`getdocoment`,
        method:"POST",
        body:data
        
      }),
      
    }),
    DeleteDocoment: build.mutation({
      query: (data) => (
        console.log(data)
        ,{
        url:`deletedocoment`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    AddmemberDocoment: build.mutation({
      query: (data) => ({
        url:`addmemberdocoment`,
        method:"POST",
        body:data
        
      }),
      
    }),
    DocomentMemberDelete: build.mutation({
      query: (data) => ({
        url:`docomentmemberdelete`,
        method:"Delete",
        body:data
        
      }),
      
    }),
    DocomentNameUpdate: build.mutation({
      query: (data) => ({
        url:`docomentnameupdate`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    alldocomentget: build.mutation({
      query: (data) => ({
        url:`alldocomentget`,
        method:"POST",
        body:data
        
      }),
      
    }),
    createfolder: build.mutation({
      query: (data) => ({
        url:`createfolder`,
        method:"POST",
        body:data
        
      }),
      
    }),
    getfolders: build.query({
      query: (data) => ({
        url:`getfolders`,
        method:"GET",
        body:data
        
      }),
      
    }),
    singlefolder: build.mutation({
      query: (data) => ({
        url:`singlefolder`,
        method:"POST",
        body:data
        
      }),
      
    }),
    
    folderDelete: build.mutation({
      query: (data) => ({
        url:`deletefolder`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    FolderNameUpdate: build.mutation({
      query: (data) => ({
        url:`foldernameupdate`,
        method:"PUT",
        body:data
        
      }),
      
    }),
    AddmemberInFolder: build.mutation({
      query: (data) => ({
        url:`addmemberFolder`,
        method:"POST",
        body:data
        
      }),
      
    }),
    DeletefolderMember: build.mutation({
      query: (data) => ({
        url:`deletefoldermember`,
        method:"DELETE",
        body:data
        
      }),
      
    }),
    
  }),
})


export const { useRegisterUserMutation,useWorkSpacecreateMutation,useLoginUserMutation,useWorkSpaceGetQuery,useCreateBoardMutation,useGetBoardMutation,useCreateTodoMutation,useGetTodosMutation,useCreateTaskNameMutation,useGetTaskNameMutation,useCreateProcessMutation,useGetProcessMutation,useCreateDoneMutation,useGetDoneMutation,useAddLabelsMutation,useDeleteLabelsMutation,useAddTodoLabelMutation,useDeleteTodoLabelMutation,useAddprocessLabelMutation,useDeleteProcessLabelMutation,useAddDoneLabelMutation,useDelteDoneLabelMutation,useTasknameUpdateMutation,useTodoUpdateMutation,useProcessUpdateMutation,useDoneUpdateMutation,useDeleteTasknameMutation,useDeleteTodoMutation,useDeleteProcessMutation,useDeleteDoneMutation,useLogoutUserMutation,useSendEmailForAddMemberMutation,useAddEditororViewerMutation,useGetBoardmemberMutation,useDeleteBoardmemberMutation,useDeleteBoardMutation,useBoardNameChangeMutation,useCreatedocomentMutation,useRecentItemsQuery,useUpdateDocomentMutation,useGetDocomentMutation,useDeleteDocomentMutation,useAddmemberDocomentMutation,useDocomentMemberDeleteMutation,useDocomentNameUpdateMutation,useAlldocomentgetMutation,useCreatefolderMutation,useGetfoldersQuery,useSinglefolderMutation,useFolderDeleteMutation,useFolderNameUpdateMutation,useAddmemberInFolderMutation,useDeletefolderMemberMutation} = UserApi