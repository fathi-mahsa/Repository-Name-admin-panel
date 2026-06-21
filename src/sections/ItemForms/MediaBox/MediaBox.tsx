"use client";
import { useUploadCreate } from "@/src/hooks/useMutaion/useUploadCreate";
import { useUploadPng } from "@/src/hooks/useMutaion/useUploadPng";
import { useUploadSvg } from "@/src/hooks/useMutaion/useUploadSvg";
import { mediaHelper, UploadData } from "@/src/helper/mediaHelper";
import { ItemState } from "@/src/types/itemTypes";
import Image from "next/image";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface MediaBoxProps {
  formState: ItemState;
  setFormState: React.Dispatch<React.SetStateAction<ItemState>>;
}
const CDN_BASE = "https://cdn.hidigimenu.com/test1/item/real/";

export default function MediaBox({ formState, setFormState }: MediaBoxProps) {
  const { mutate: uploadCreate } = useUploadCreate();
  const { mutate: uploadPng } = useUploadPng();
  const { mutate: uploadSvg } = useUploadSvg();

  const mutations = {
    uploadPng: (data: UploadData) =>
      uploadPng(data, {
        onSuccess: (url: string) => {
          setFormState((prev) => ({
            ...prev,
            itemFiles: [...prev.itemFiles, { fileName: url, fileType: 0 }],
          }));
        },
      }),

    uploadSvg: (data: UploadData) =>
      uploadSvg(data, {
        onSuccess: (url: string) => {
          setFormState((prev) => ({
            ...prev,
            itemFiles: [...prev.itemFiles, { fileName: url, fileType: 2 }],
          }));
        },
      }),

    uploadCreate: (data: UploadData) =>
      uploadCreate(data, {
        onSuccess: (url: string) => {
          setFormState((prev) => ({
            ...prev,
            itemFiles: [...prev.itemFiles, { fileName: url, fileType: 2 }],
          }));
        },
      }),
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const uploadData: UploadData = { file, uploadType: 2 };

    mediaHelper(uploadData, mutations);
    e.target.value = "";
  };

  return (
    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 hover:border-gray-500 rounded-2xl bg-neutral-50 p-8 hover:bg-gray-100 transition duration-400">
      <div className="flex flex-col items-center md:flex-row lg:flex-col">
          <span className="text-2xl font-medium">
          عکس های خود را بکشید و رها کنید
        </span>

        <label className="cursor-pointer">
          <span className="text-blue-500 text-2xl font-medium underline">
            یا برای انتخاب فایل کلیک کنید
          </span>
          <input
            type="file"
            multiple
            accept=".jpeg,.jpg,.png,.gif,.svg"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      </div>

      <div className="text-lg text-gray-500 flex flex-col items-center gap-1">
        <p>حداکثر اندازه فایل 3100KB</p>
        <p>فرمت های پشتیبانی شده: *.jpeg, *.jpg, *.png, *.gif, *.svg</p>
        <p>حداکثر 10 عکس</p>
      </div>

      {formState.itemFiles.map((file, idx) => (
        <div key={idx} className="relative overflow-hidden grid">
          <button
            type="button"
            aria-label="btn"
            onClick={() =>
              setFormState((prev) => ({
                ...prev,
                itemFiles: prev.itemFiles.filter((_, i) => i !== idx),
              }))
            }
            className="absolute z-10 w-8 h-8 text-white flex cursor-pointer"
          >
            <XMarkIcon />
          </button>

          <Image
            src={`${CDN_BASE}${file.fileName}`}
            alt="عکس"
            width={200}
            height={200}
            unoptimized
          />
        </div>
      ))}
    </div>
  );
}
