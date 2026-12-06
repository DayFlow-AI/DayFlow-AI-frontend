export default interface ProfileSectionProps {
  ref: React.RefObject<HTMLDivElement | null>;
  setMessage: (value: string | undefined) => void;
}
