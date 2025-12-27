const PropertyPage = async ({ params }) => {
  const { id } = await params;
  return <div className="text-2xl font-bold">PropertyPage {id}</div>;
};

export default PropertyPage;
