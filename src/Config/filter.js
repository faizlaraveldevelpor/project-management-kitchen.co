import { BoardModel } from "@/models/BoardModel";
import { docomenrModel } from "@/models/DocomentModel";

class Boardnamefilter{
    async filterByMembers (form) {
       
     
       
        
        if (form?.get("editorId")) {
            
            
            return await BoardModel.find({workSpaceId:form?.get("id"),editor:form?.get("editorId")})
        }if (form?.get("viewerId")) {
             return await BoardModel.find({workSpaceId:form?.get("id"),viewer:form?.get("viewerId")})
        }
     if (form.get("text")) {
                     return await BoardModel.find({workSpaceId:form?.get("id"),name:form.get("text")})
     }
         
          return  await  BoardModel?.find({workSpaceId:form?.get("id")})
        
        
    } 
}
class DocomentFilter{
   async filtersDocoment(form,cookieCompare){
    if (form.get("text")) {
      return  await docomenrModel.find({creater:cookieCompare?.id,name:form.get("text")}).populate([{path:"editor"},{path:"viewer"},,{path:"creater"}])
    }
     if (form?.get("editorId")) {
            
            
             return await docomenrModel.find({creater:cookieCompare?.id,editor:form?.get("editorId")})
    
            
        }
        if (form?.get("viewerId")) {
             return await docomenrModel.find({creater:cookieCompare?.id,viewer:form?.get("viewerId")})
        }
return await docomenrModel.find().populate([{path:"editor"},{path:"viewer"},,{path:"creater"}])
    }
}
export let boardNameFilter=new Boardnamefilter()
export let docomentFilter=new DocomentFilter()


