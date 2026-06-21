"use client";

import Input from "@/src/components/Input/Input";
import ToggleSwitch from "@/src/components/ToggleSwitch/ToggleSwitch";
import { updateSelectValue } from "@/src/helper/updaterHelper";
import { ItemState } from "@/src/types/itemTypes";

interface WarehouseFormProps {
  formState: ItemState;
  setFormState: React.Dispatch<React.SetStateAction<ItemState>>;
}
function WarehouseForm({ formState, setFormState }: WarehouseFormProps) {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        <Input
          label="موجودی روزانه"
          mark="*"
          value={formState.dailyInventory}
          onChange={(e) =>
            updateSelectValue(
              setFormState,
              "dailyInventory",
              +e.target.value.replace(/\D/g, "")
            )
          }
        />

        <Input
          label="موجودی پیش فرض"
          mark="*"
          value={formState.fixDailyInventory}
          onChange={(e) =>
            updateSelectValue(
              setFormState,
              "fixDailyInventory",
              +e.target.value.replace(/\D/g, "")
            )
          }
        />
      </div>

      <div>
        <ToggleSwitch
          label="موجودی فروش"
          value={formState.isInventory}
          onChange={(newValue) =>
            updateSelectValue(setFormState, "isInventory", newValue)
          }
        />
      </div>
    </div>
  );
}

export default WarehouseForm;
