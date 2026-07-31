import type FormInputProps from "../../model/form-input-props";
import style from "./FormInput.module.css";

const FormInput = (props: FormInputProps) => {
  return (
    <input
      className={props.className ? props.className : style.formInput}
      {...props}
    />
  );
};
export default FormInput;
