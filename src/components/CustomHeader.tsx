interface CustomHeaderProps {
  title: string;
  subtitle: string;
}

export const CustomHeader = ({ title, subtitle }: CustomHeaderProps) => {
  return (
    <header className="custom-header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
};
