type ButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  isLoading?: boolean;
  disabled?: boolean;
};

export default function Button({ children, type = "button", onClick, isLoading = false, disabled = false }: ButtonProps) {
  return (
    <button type={type} onClick={onClick} disabled={isLoading || disabled} className="button">
      {isLoading && <span className="loader"></span>}
      {children}
    </button>
  );
}
