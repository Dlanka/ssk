import type {
  Control,
  FieldPath,
  FieldValues,
  RegisterOptions,
} from "react-hook-form";

export interface SwitchViewProps {
  value: boolean;
  onChange: (nextValue: boolean) => void;
  onBlur?: () => void;
  disabled?: boolean;
  yesLabel?: string;
  noLabel?: string;
  className?: string;
}

export interface SwitchControllerProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  name?: FieldPath<TFieldValues>;
  control?: Control<TFieldValues>;
  rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>;
  value?: boolean;
  defaultValue?: boolean;
  onBlur?: () => void;
  disabled?: boolean;
  yesLabel?: string;
  noLabel?: string;
  className?: string;
  onValueChange?: (value: boolean) => void;
}
