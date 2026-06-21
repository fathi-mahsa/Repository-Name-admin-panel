import { useMutation } from "@tanstack/react-query";
import axios from "axios";

interface UploadSvgRequest {
  file: File;
  uploadType: number;
}

// const CDN_BASE = "https://cdn.hidigimenu.com/test1/item/real/";

export function useUploadSvg() {
  return useMutation({
    mutationFn: async ({ file, uploadType }: UploadSvgRequest) => {
      const formData = new FormData();
      formData.append("File", file);
      formData.append("UploadType", uploadType.toString());

      const response = await axios.post(
        `https://cdn.hidigimenu.com/api/Upload/test1/SVG`,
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
