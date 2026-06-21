import { useMutation } from "@tanstack/react-query";
import axios from "axios";

interface UploadCreateRequest {
  file: File;
  uploadType: number;
}

// const CDN_BASE = "https://cdn.hidigimenu.com/test1/item/real/";

export function useUploadCreate() {
  return useMutation({
    mutationFn: async ({ file, uploadType }: UploadCreateRequest) => {
      const formData = new FormData();
      formData.append("File", file);
      formData.append("UploadType", uploadType.toString());

      const response = await axios.post(
        `https://cdn.hidigimenu.com/api/Upload/test1/Create`,
        formData,
        {
          headers: {
            Accept: "*/*",
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // return (CDN_BASE + response.data.result) as string;
      return response.data.result as string;
    },
  });
}
