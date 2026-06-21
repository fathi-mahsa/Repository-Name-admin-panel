export interface UploadData {
  file: File;
  uploadType: number;
}

export interface UploadMutations {
  uploadPng: (data: UploadData) => void;
  uploadSvg: (data: UploadData) => void;
  uploadCreate: (data: UploadData) => void;
}

export function mediaHelper(
  uploadData: UploadData,
  mutations: UploadMutations
) {
  const fileType = uploadData.file.name.split(".").pop()?.toLowerCase();

  const finalData = {
    ...uploadData,
    uploadType: uploadData.uploadType, // ************* //
  };

  if (fileType === "png") {
    mutations.uploadPng(finalData);
    return;
  }

  if (fileType === "svg") {
    mutations.uploadSvg(finalData);
    return;
  }

  mutations.uploadCreate(finalData);
}
