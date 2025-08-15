import imagekit from 'imagekit'
let ImageKitFileUpload=async(fileBuffer)=>{
    await imagekit.upload({
          file: fileBuffer,
          fileName: file.originalFilename || 'upload.jpg',
          folder: 'nextjs_uploads',
        })
}