import { useNavigate } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
  backLink: string;
  suffix?: string;
}

export const PageHeader = ({ title, backLink, suffix }: PageHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => navigate(backLink)}
        className="text-gray-600 hover:text-gray-900"
      >
        ← Back
      </button>
      <h1 className="text-3xl font-bold text-gray-900">
        {title}
        {suffix && <span className="text-gray-500"> {suffix}</span>}
      </h1>
    </div>
  );
};
