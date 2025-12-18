import BlogSection from "@/component/BlogSection";
import {  getBooks} from "@/services/product/get-product";
import configPromise from "@payload-config";
import { getPayload } from "payload";

export default async function Page() {
  const payload = await getPayload({ config: configPromise });

  const clothes = await  getBooks({ category: "clothes", payload });
  const food = await  getBooks({ category: "food", payload });
  const fruit = await  getBooks({ category: "fruit", payload });

  return (
    <div className="mx-auto max-w-300 p-10 space-y-12">
      <BlogSection title="Clothes" items={clothes.docs} />
      <BlogSection title="Food" items={food.docs} />
      <BlogSection title="Fruits" items={fruit.docs} />
    </div>
  );
}
