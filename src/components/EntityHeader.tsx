import { Link } from 'react-router-dom';

interface EntityHeaderProps {
  title: string;
  itemCount: number;
  newItemLink: string;
  newItemLabel?: string;
}

export const EntityHeader = ({
  title,
  itemCount,
  newItemLink,
  newItemLabel = '+ New',
}: EntityHeaderProps) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      {itemCount > 0 && (
        <Link
          to={newItemLink}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          {newItemLabel}
        </Link>
      )}
    </div>
  );
};
