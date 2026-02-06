import React from "react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const FormInput = ({ label, type, name, placeholder, error, ...props }) => {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <Input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        {...props}
      />

      {error && (
        <span
          id={`${name}-error`}
          className="error-message text-xs text-destructive"
          role="alert"
        >
          {error}
        </span>
      )}
    </Field>
  );
};

export default FormInput;
