const FileModel = require("../Models/fileSchema");

const getFile = async(req, res) => {
    try{
        const files=await FileModel.find()
        return res.status(200).json({
            success:true,
            message:"Successfully the files fetched",
            files
        })
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"unable to get the files"
        })
    }
};

const postFile = async (req, res) => {

    try {

        console.log(req.file);

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "File not uploaded"
            });
        }

        const fileData = await FileModel.create({

            fileName: req.file.originalname,

            fileType: req.file.mimetype,

            fileSize: req.file.size.toString(),

            fileUrl: req.file.path,

            isPublic: req.body.isPublic === "true" || req.body.isPublic === true,

            uploadedBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "File uploaded successfully",
            fileData
        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Unable to upload file"
        });
    }
};

const putFile = async(req, res) => {
    const { id } = req.params;

    try {

        console.log(req.body);
        console.log(req.params.id);

        let updateData = {
            ...req.body
        };

        // If new file uploaded
        if (req.file) {

            updateData.fileName = req.file.originalname;
            updateData.fileType = req.file.mimetype;
            updateData.fileSize = req.file.size.toString();
            updateData.fileUrl = req.file.path;
        }

        const updateFile = await FileModel.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updateFile) {
            return res.status(404).json({
                success: false,
                message: "File not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Updated Successfully",
            updateFile
        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const getSingleFile = async(req, res) => {
    const {id}=req.params
    try{
        const singleFile=await FileModel.findById(id)
        return res.status(200).json({
            success:true,
            message:"succesfully fetched single file",
            singleFile
        })
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"Unable to fetch single file"
        })
    }
};

const deleteFile = async(req, res) => {
    const {id}=req.params
    try{
        const singleFile=await FileModel.findByIdAndDelete(id)
        return res.status(200).json({
            success:true,
            message:"succesfully deleted  file",
            singleFile
        })
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"Unable to delete file"
        })
    }
};

module.exports = {
    postFile,
    putFile,
    getSingleFile,
    deleteFile,
    getFile
};