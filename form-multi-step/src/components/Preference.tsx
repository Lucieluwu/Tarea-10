import { Controller, type Control, type FieldErrors } from "react-hook-form";
import type { FormValues } from "../types/form-values";

interface PreferenceProps {
  control: Control<FormValues>;
  errors?: FieldErrors<FormValues>;
}

const Preference = ({ control, errors }: PreferenceProps) => {
  return (
    <>
      <label htmlFor="preferredContactMethod">Preferred Contact Method: </label>
      <Controller
        control={control}
        name="preferredContactMethod"
        render={({ field }) => {
          return (
            <>
              <label htmlFor="email">Email</label>
              <input {...field} id="email" type="radio" value="Email" />
              <label htmlFor="phone">Phone</label>
              <input {...field} id="phone" type="radio" value="Phone" />
              <label htmlFor="whatsapp">Email</label>
              <input {...field} id="whatsapp" type="radio" value="WhatsApp" />
            </>
          );
        }}
      />
      {errors?.preferredContactMethod && (
        <p>{errors.preferredContactMethod.message}</p>
      )}
    </>
  );
};

export default Preference;
