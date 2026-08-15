import type FormInputProps from "@/shared/model/form-input-props";
import style from "./FormInput.module.css";
import clsx from "clsx";

const FormInput = ({ className, ...rest }: FormInputProps) => {
  return (
    <input
      readOnly={true}
      onFocus={(e) => e.target.removeAttribute("readonly")}
      className={clsx(style.formInput, className)}
      {...rest}
    />
  );
};
export default FormInput;
