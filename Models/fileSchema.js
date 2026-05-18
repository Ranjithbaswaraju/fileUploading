const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
    {
        fileName: {
            type: String,
            required: true,
            trim: true
        },

        fileType: {
            type: String,
            required: true
        },

        fileSize: {
            type: Number,
            required: true
        },

        fileUrl: {
            type: String,
            required: true
        },

        isPublic: {
            type: Boolean,
            default: false
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const FileModel = mongoose.model("File", fileSchema);
module.exports=FileModel