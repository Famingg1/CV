import EmptyState from '../EmptyState';

export default function EmptyStateExample() {
  return (
    <div className="bg-background p-8">
      <EmptyState onAction={() => console.log('Create document clicked')} />
    </div>
  );
}
