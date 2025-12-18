import { type BasePayload } from 'payload';

type GetBooksProps = {
  limit?: number;
  page?: number;
  category?: 'clothes' | 'food' | 'fruit';
  payload: BasePayload;
};

export async function getBooks(props: GetBooksProps) {
  const { limit = 10, page = 1, category, payload } = props;

  const product = await payload.find({
    collection: 'product',
    limit,
    page,
    sort: '-createdAt',
    where: category
      ? {
          category: {
            equals: category,
          },
        }
      : {},
    select: {
      title: true,
      slug: true,
      subtitle: true,
      image: true,
      button2: true,
      button3: true,
      category: true,
    },
  });

  return product;
}
