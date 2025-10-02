import type { Control, FieldErrors } from "react-hook-form";
import PersonalInfo from "./PersonalInfo";
import Adress from "./Adress";
import Preference from "./Preference";
import type { FormValues } from "../types/form-values";

interface StepContentProps {
  currentStep: number;
  control: Control<FormValues>;
  errors?: FieldErrors<FormValues>;
}

const StepContent = ({ currentStep, control, errors }: StepContentProps) => {
  switch (currentStep) {
    case 1:
      return <PersonalInfo control={control} errors={errors} />;
    case 2:
      return <Adress control={control} errors={errors} />;
    case 3:
      return <Preference control={control} errors={errors} />;
    default:
      return null;
  }
};

export default StepContent;
