import Categories from "@/components/Categories";
import FeaturedItems from "@/components/FeaturedItems";
import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";

const page = () => {
  return (
    <div>
      <Hero />
      <ValueProps />
      <Categories />
      <FeaturedItems />
    </div>
  );
};

export default page;
