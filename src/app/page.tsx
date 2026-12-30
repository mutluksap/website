import Home from "@/app/home/page";

// Refresh the GitHub project list hourly instead of only on deploy.
export const revalidate = 3600;

const Index = async () =>  {
  return (
      <Home />
  );
}

export default Index;
