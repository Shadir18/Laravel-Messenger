import React from "react";
import { PaperClipIcon } from "@heroicons/react/24/solid";
import { formatBytes, isPDF, isPreviewable, isVideo } from "@/helpers";

const AttachmentPreview = ({ file }) => {
    return (
        <div className="w-full h-20 flex items-center gap-2 py-2 px-3 rounded-md bg-slate-800 overflow-hidden">
            <div className="w-24 h-16 shrink-0 flex items-center justify-center">
                {isPDF(file.file) && <img src="/img/pdf/.png" className="w-8" />}
                {isVideo(file.file) && (
                    <video
                        src={file.url}
                        controls
                        preload="metadata"
                        className="w-24 max-h-20 object-contain rounded"
                    />
                )}
                {!isPreviewable(file.file) && (
                    <div className="flex justify-center items-center w-10 h-10 bg-gray-700 rounded">
                        <PaperClipIcon className="w-6" />
                    </div>
                )}
            </div>
            <div className="flex-1 text-gray-400 text-nowrap text-ellipsis overflow-hidden">
                <h3>{file.file.name}</h3>
                <p className="text-xs">{formatBytes(file.file.size)}</p>
            </div>
        </div>
    );
};

export default AttachmentPreview;