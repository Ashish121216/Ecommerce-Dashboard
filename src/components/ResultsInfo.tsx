interface ResultsInfoProps {
  itemCount: number;
  itemLabel: string;
  currentPage?: number;
  totalPages?: number;
}

export const ResultsInfo = ({
  itemCount,
  itemLabel,
  currentPage,
  totalPages,
}: ResultsInfoProps) => {
  const label = itemCount !== 1 ? itemLabel : itemLabel.slice(0, -1);

  if (currentPage && totalPages) {
    return (
      <div className="text-xs sm:text-sm text-gray-600">
        Showing {itemCount} of {itemCount} {label} (Page {currentPage} of {totalPages})
      </div>
    );
  }

  return (
    <div className="text-xs sm:text-sm text-gray-600">
      Showing {itemCount} {label}
    </div>
  );
};
