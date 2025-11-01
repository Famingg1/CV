import DocumentCard from '../DocumentCard';

export default function DocumentCardExample() {
  return (
    <div className="p-8 bg-background max-w-md">
      <DocumentCard
        id={1}
        type="cv"
        companyName="Google Inc."
        position="Senior Software Engineer"
        createdAt="2 days ago"
        templateName="Modern Professional"
      />
    </div>
  );
}
