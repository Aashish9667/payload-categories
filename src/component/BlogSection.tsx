type BlogSectionProps = {
  title: string;
  items: any[];
};

export default function BlogSection({ title, items }: BlogSectionProps) {
  if (!items || !items.length) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {items.map((item) => (
          <div key={item.id} className="w-80 shadow rounded-md">
            {typeof item.image === "object" && item.image?.url && (
              <img
                className="rounded-t-md w-full"
                src={`http://localhost:3001${item.image.url}`}
                alt={item.title ?? ""}
              />
            )}

            <div className="p-5">
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-gray-600">{item.subtitle}</p>

              <div className="flex justify-end gap-2 mt-3">
                {item.button2 && (
                  <button className="border px-2 rounded-md">
                    {item.button2}
                  </button>
                )}
                {item.button3 && (
                  <button className="border px-2 rounded-md">
                    {item.button3}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
