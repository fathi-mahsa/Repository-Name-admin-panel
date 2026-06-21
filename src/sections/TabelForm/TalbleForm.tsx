"use client";

import Button from "@/src/components/Button/Button";
import CustomSelect from "@/src/components/CustomSelect/CustomSelect";
import Input from "@/src/components/Input/Input";
import { updateSelectValue } from "@/src/helper/updaterHelper";
import { useSalon } from "@/src/hooks/useMutaion/useSalon";
import { useTableCreate } from "@/src/hooks/useMutaion/useTableCreate";
import { initialTableState, TableState } from "@/src/types/tableTypes";
import { BookmarkIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import React, { useEffect, useState } from "react";

function TableForm() {
  const [formState, setFormState] = useState<TableState>(initialTableState);

  const { mutate: salonM, data: salonD } = useSalon();
  const salons: { name: string; id: number }[] = salonD?.result.items ?? [];

  const { mutate: create } = useTableCreate();

  useEffect(() => {
    salonM({
      totalCount: 0,
      pageIndex: 0,
      itemsPerPage: 0,
      items: [],
      sortBy: "id",
      sortOrder: 0,
    });
  }, [salonM]);

  const handleValid = () => {
    let isValid = true;

    const errors = {
      nameError: "",
      capacityError: "",
      salonIdError: "",
    };
    if (!formState.name.trim()) {
      errors.nameError = "نام میز الزامی است";
      isValid = false;
    }
    if (!formState.capacity) {
      errors.capacityError = "ظرفیت میز را وارد کنید";
      isValid = false;
    }
    if (!formState.salonId) {
      errors.salonIdError = "یک سالن را انتخاب کنید";
      isValid = false;
    }
    setFormState((prev) => ({ ...prev, ...errors }));

    return isValid;
  };

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };
  return (
    <div className="p-10 flex gap-8 items-start">
      <form
        onSubmit={handleCreate}
        className="flex flex-col flex-1 p-8 bg-neutral-50 rounded-xl shadow-lg"
      >
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Input
              label="نام میز"
              mark="*"
              value={formState.name}
              onChange={(e) => {
                updateSelectValue(setFormState, "name", e.target.value);
                updateSelectValue(setFormState, "nameError", "");
                console.log(formState.name);
              }}
              placeholder="نام میز را وارد کنید"
              error={formState.nameError}
            />
            <Input
              label="ظرفیت"
              mark="*"
              value={formState.capacity}
              onChange={(e) => {
                if (/^\d*$/.test(e.target.value)) {
                  updateSelectValue(setFormState, "capacity", e.target.value);
                  updateSelectValue(setFormState, "capacityError", "");
                }
              }}
              placeholder="ظرفیت را وارد کنید"
            />
            <CustomSelect
              label="انتخاب سالن"
              mark="*"
              icon={<ChevronDownIcon className="w-6 h-6 text-gray-500" />}
              value={formState.salonId}
              onChange={(value) => {
                updateSelectValue(setFormState, "salonId", value);
                updateSelectValue(setFormState, "salonIdError", "");
              }}
              placeholder="انتخاب کنید"
              options={(salons || []).map((u) => ({
                label: u.name,
                value: u.id,
              }))}
            />
          </div>

          <div className="mt-auto pt-10 self-end">
            <Button
              label="ذخیره"
              icon={<BookmarkIcon className="w-8 h-8 pb-1" />}
              className="p-4 flex gap-2"
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default TableForm;
