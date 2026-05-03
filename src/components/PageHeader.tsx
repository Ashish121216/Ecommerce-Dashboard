import { useNavigate } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
  backLink: string;
  suffix?: string;
}

export const PageHeader = ({ title, backLink, suffix }: PageHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
      <button
        onClick={() => navigate(backLink)}
        className="text-gray-600 hover:text-gray-900 text-sm sm:text-base"
      >
        ← Back
      </button>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
        {title}
        {suffix && <span className="text-gray-500 text-lg sm:text-2xl"> {suffix}</span>}
      </h1>
    </div>
  );
};
