import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Dialog,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { usePresetDialog } from "@/hooks/routine/use-preset-dialog";
import { Preset } from "@/services/presets.service";
import { texts } from "@/texts";

type PresetDialogProps = {
  onCreate: (data: Omit<Preset, "id">) => void;
  onEdit: (data: Preset) => void;
};

export function PresetDialog({ onCreate, onEdit }: PresetDialogProps) {
  const dialogHandle = usePresetDialog();

  const handleEdit = (data: Preset) => {
    onEdit(data);
    dialogHandle?.close();
  };

  const handleCreate = (data: Omit<Preset, "id">) => {
    onCreate(data);
    dialogHandle?.close();
  };

  return (
    <Dialog handle={dialogHandle}>
      {({ payload }) => {
        const isEditMode = !!payload;
        return (
          <DialogContent
            className="max-w-md"
            render={(props) => (
              <form
                onSubmit={(e) => {
                  e.preventDefault();

                  const formData = new FormData(e.currentTarget);
                  const title = formData.get("title") as string;
                  const durationMinutes = Number(
                    formData.get("durationMinutes") as string,
                  );
                  const leadMinutes = Number(
                    formData.get("leadMinutes") as string,
                  );

                  if (isEditMode && payload) {
                    handleEdit({
                      ...payload,
                      title,
                      durationMinutes,
                      leadMinutes,
                    });
                  } else {
                    handleCreate({ title, durationMinutes, leadMinutes });
                  }
                }}
                {...props}
              />
            )}
          >
            <DialogHeader>
              <DialogTitle>Preset</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <Field>
                <FieldLabel htmlFor="title">
                  {texts.routine.preset.fields.title}
                </FieldLabel>
                <Input defaultValue={payload?.title} name="title" />
              </Field>
              <Field>
                <FieldLabel htmlFor="durationMinutes">
                  {texts.routine.preset.fields.durationMinutes}
                </FieldLabel>
                <Input
                  type="number"
                  defaultValue={payload?.durationMinutes}
                  name="durationMinutes"
                  step="15"
                  min="15"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="leadMinutes">
                  {texts.routine.preset.fields.leadMinutes}
                </FieldLabel>
                <Input
                  type="number"
                  defaultValue={payload?.leadMinutes}
                  name="leadMinutes"
                  step="5"
                  min="0"
                />
              </Field>
            </div>
            <DialogFooter>
              <Button type="submit">
                {isEditMode
                  ? texts.common.actions.save
                  : texts.common.actions.create}
              </Button>
            </DialogFooter>
          </DialogContent>
        );
      }}
    </Dialog>
  );
}
