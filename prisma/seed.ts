import { prisma } from "@/lib/prisma";

const main = async () => {
  await prisma.postCategory?.deleteMany();
  await prisma.post?.deleteMany();
  await prisma.category?.deleteMany();

  const c1 = await prisma.category.create({ data: { name: "カテゴリ1" } });
  const c2 = await prisma.category.create({ data: { name: "カテゴリ2" } });
  const c3 = await prisma.category.create({ data: { name: "カテゴリ3" } });
  const c4 = await prisma.category.create({ data: { name: "カテゴリ4" } });

  await prisma.post.create({
    data: {
      title: "投稿1",
      content: "投稿1の本文。<br/>投稿1の本文。投稿1の本文。",
      coverImageURL: "https://w1980.blob.core.windows.net/pg3/cover-img-red.jpg",
      categories: { create: [{ categoryId: c1.id }, { categoryId: c2.id }] },
    },
  });
  await prisma.post.create({
    data: {
      title: "投稿2",
      content: "投稿2の本文。<br/>投稿2の本文。投稿2の本文。",
      coverImageURL: "https://w1980.blob.core.windows.net/pg3/cover-img-green.jpg",
      categories: { create: [{ categoryId: c2.id }, { categoryId: c3.id }] },
    },
  });
  await prisma.post.create({
    data: {
      title: "投稿3",
      content: "投稿3の本文。<br/>投稿3の本文。投稿3の本文。",
      coverImageURL: "https://w1980.blob.core.windows.net/pg3/cover-img-purple.jpg",
      categories: {
        create: [{ categoryId: c1.id }, { categoryId: c3.id }, { categoryId: c4.id }],
      },
    },
  });
  await prisma.post.create({
    data: {
      title: "投稿4",
      content: "投稿4の本文。<br/>投稿4の本文。投稿4の本文。",
      coverImageURL: "https://w1980.blob.core.windows.net/pg3/cover-img-yellow.jpg",
    },
  });
};

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });