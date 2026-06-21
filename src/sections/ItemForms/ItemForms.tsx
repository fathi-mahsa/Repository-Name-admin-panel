"use client";

import { useEffect, useState } from "react";
import GeneralForm from "./GeneralForm/GeneralForm";
import WarehouseForm from "./WarehouseForm/WarehouseForm";
import OthersForm from "./OthersForm/OthersForm";
import MediaBox from "./MediaBox/MediaBox";
import Button from "@/src/components/Button/Button";
import { BookmarkIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { useItemCreate } from "@/src/hooks/useMutaion/useItemCreate";
import { useRouter } from "next/navigation";
import { initialItemState, ItemState } from "@/src/types/itemTypes";

import { useSearchParams } from "next/navigation";
import { useSelect } from "@/src/hooks/useQuery/useSelect";
import { useEdit } from "@/src/hooks/useMutaion/useEdit";
import { toast } from "react-toastify";

type TabId = 1 | 2 | 3 | 4;

export default function ItemForms() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>(1);
  const [isMobile, setIsMobile] = useState(false);
  const [formState, setFormState] = useState<ItemState>(initialItemState);

  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") ?? "create";
  const itemId = searchParams.get("id")
    ? Number(searchParams.get("id"))
    : undefined;

  const { mutate: create } = useItemCreate();
  const { mutate: edit } = useEdit();
  const { data: itemSelect } = useSelect(itemId);

  useEffect(() => {
    if (!itemSelect) return;
    const timeout = setTimeout(() => setFormState(itemSelect), 0);
    return () => clearTimeout(timeout);
  }, [itemSelect]);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 1024);
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const tabs = [
    { id: 1, label: "عمومی" },
    { id: 2, label: "انبار" },
    ...(isMobile ? [{ id: 3, label: "مدیا" }] : []),
    { id: isMobile ? 4 : 3, label: "سایر" },
  ];

  const handleValid = () => {
    let isValid = true;

    const errors = {
      nameError: "",
      categoriesIdError: "",
    };

    if (!formState.name.trim()) {
      errors.nameError = "نام آیتم الزامی است";
      isValid = false;
    }
    if (!formState.categoriesId) {
      errors.categoriesIdError = "دسته بندی را انتخاب کنید";
      isValid = false;
    }

    setFormState((prev) => ({
      ...prev,
      ...errors,
    }));

    return isValid;
  };

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!handleValid()) return;
    if (mode === "create") {
      create(formState, {
        onSuccess: () => {
          toast.success("آیتم با موفقیت ایجاد شد");
          router.push("/item-list");
        },
      });
    } else if (mode === "edit") {
      edit(formState, {
        onSuccess: () => {
          toast.success("آیتم با موفقیت ویرایش شد");
          router.push("/item-list");
        },
      });
    }
  };

  return (
    <div className="p-10 flex gap-8 items-start">
      {!isMobile && (
        <div className="w-[320px] shrink-0">
          <MediaBox formState={formState} setFormState={setFormState} />
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="flex flex-col flex-1 p-8 bg-neutral-50 rounded-xl shadow-lg"
      >
        <div className="relative flex gap-10 pb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as TabId)}
              className="relative pb-2 font-medium"
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-blue-500 rounded" />
              )}
            </button>
          ))}
        </div>

        {activeTab === 1 && (
          <GeneralForm formState={formState} setFormState={setFormState} />
        )}
        {activeTab === 2 && (
          <WarehouseForm formState={formState} setFormState={setFormState} />
        )}
        {isMobile && activeTab === 3 && (
          <MediaBox formState={formState} setFormState={setFormState} />
        )}
        {activeTab === (isMobile ? 4 : 3) && (
          <OthersForm formState={formState} setFormState={setFormState} />
        )}

        <div className="mt-auto pt-10 self-end">
          <Button
            type="submit"
            label={mode === "create" ? "ذخیره" : "ویرایش"}
            icon={
              mode === "create" ? (
                <BookmarkIcon className="w-8 h-8 pb-1" />
              ) : (
                <PencilSquareIcon className="w-8 h-8 pb-1" />
              )
            }
            className="p-4 flex gap-2"
          />
        </div>
      </form>
    </div>
  );
}
