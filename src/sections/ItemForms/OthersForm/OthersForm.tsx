"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import CustomSelect from "@/src/components/CustomSelect/CustomSelect";
import SliderTooltip from "@/src/components/SliderTooltip/SliderWithTooltip";
import ToggleSwitch from "@/src/components/ToggleSwitch/ToggleSwitch";
import Input from "@/src/components/Input/Input";
import { useDisplayStatus } from "@/src/hooks/useQuery/useDisplayStatus";
import { useShowLable } from "@/src/hooks/useQuery/useShowLable";
import { useMealType } from "@/src/hooks/useQuery/useMealType";
import { updateSelectValue } from "@/src/helper/updaterHelper";
import { ItemState } from "@/src/types/itemTypes";

interface OthersFormProps {
  formState: ItemState;
  setFormState: React.Dispatch<React.SetStateAction<ItemState>>;
}

function OthersForm({ formState, setFormState }: OthersFormProps) {
  const { data: displayStatusD } = useDisplayStatus();
  const displayStatus: { content: string; value: number }[] =
    displayStatusD?.result ?? [];
  const { data: showLableD } = useShowLable();
  const lables: { content: string; value: number }[] = showLableD?.result ?? [];
  const { data: MealTypeD } = useMealType();
  const mealTypes: { content: string; value: number }[] =
    MealTypeD?.result ?? [];

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <CustomSelect
          label="برچسب"
          mark="*"
          icon={<ChevronDownIcon className="w-6 h-6 text-gray-500" />}
          value={formState.lable}
          onChange={(val) => updateSelectValue(setFormState, "lable", val)}
          options={(lables || []).map((l) => ({
            label: l.content,
            value: l.value,
          }))}
        />

        <CustomSelect
          label="وضعیت نمایش"
          mark="*"
          value={formState.displayStatus}
          icon={<ChevronDownIcon className="w-6 h-6 text-gray-500" />}
          onChange={(val) =>
            updateSelectValue(setFormState, "displayStatus", val)
          }
          options={displayStatus.map((d) => ({
            label: d.content,
            value: d.value,
          }))}
        />

        <CustomSelect
          label="وعده غذایی"
          mark="*"
          value={formState.mealType}
          icon={<ChevronDownIcon className="w-6 h-6 text-gray-500" />}
          onChange={(val) => updateSelectValue(setFormState, "mealType", val)}
          options={mealTypes.map((m) => ({
            label: m.content,
            value: m.value,
          }))}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {formState.weekday.map((d) => (
          <label
            key={d.id}
            className="flex items-center gap-2 bg-gray-300 rounded-lg cursor-pointer px-3 py-2"
          >
            <input
              type="checkbox"
              checked={formState.weekdays.includes(d.id)}
              onChange={() => {
                const newSelected = formState.weekdays.includes(d.id)
                  ? formState.weekdays.filter((id) => id !== d.id)
                  : [...formState.weekdays, d.id];
                updateSelectValue(setFormState, "weekdays", newSelected);
              }}
            />
            {d.name}
          </label>
        ))}
      </div>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        <SliderTooltip
          label="اولویت"
          value={formState.priority}
          min={0}
          max={100}
          onChange={(value) =>
            updateSelectValue(setFormState, "priority", value)
          }
        />

        <SliderTooltip
          label="مدت زمان آماده سازی"
          value={formState.preparationTime}
          min={0}
          max={100}
          onChange={(value) =>
            updateSelectValue(setFormState, "preparationTime", value)
          }
        />
      </div>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        <ToggleSwitch
          label="نمایش در فروش به صورت دکمه"
          value={formState.btnDisplay}
          onChange={(newValue) =>
            updateSelectValue(setFormState, "btnDisplay", newValue)
          }
        />

        <ToggleSwitch
          label="تخفیف پذیر"
          value={formState.discountAble}
          onChange={(newValue) =>
            updateSelectValue(setFormState, "discountAble", newValue)
          }
        />
      </div>

      <div>
        <Input
          label="برچسب ها"
          value={formState.tags}
          onChange={(e) =>
            updateSelectValue(setFormState, "tags", Number(e.target.value))
          }
          placeholder="برچسب ها را وارد کنید"
        />
      </div>
    </div>
  );
}

export default OthersForm;
