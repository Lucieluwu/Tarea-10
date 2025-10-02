import { useForm } from "react-hook-form";
import StepContent from "./components/StepContent";
import { useState } from "react";
import type { FormValues } from "./types/form-values";

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      age: 0,
      email: "",
      country: "",
      city: "",
      zipCode: "",
    },
  });

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const onSubmit = (data: FormValues) => {
    console.log("formulario enviado");
    console.log(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <StepContent
          currentStep={currentStep}
          control={control}
          errors={errors}
        />
        {currentStep === 3 ? (
          <button type="submit">Submit</button>
        ) : (
          <button type="button" onClick={handleNext}>
            Next
          </button>
        )}
      </form>
    </div>
  );
};

export default App;
