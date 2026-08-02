import type FormInputProps from "../../model/form-input-props";
import style from "./FormInput.module.css";

const FormInput = (props: FormInputProps) => {
  return (
    <input
      className={`${style.formInput} ${props.className ?? ""}`}
      {...props}
    />
  );
};
export default FormInput;
