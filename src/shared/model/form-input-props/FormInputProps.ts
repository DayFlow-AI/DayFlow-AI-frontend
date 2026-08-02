export default interface FormInputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  className?: string;
  ref?: React.Ref<any>;
  id?: string;
}
