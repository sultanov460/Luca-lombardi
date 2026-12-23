import { ProductPage, productMetadata } from "@/widgets/ProductPage";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  return productMetadata((await params).id);
}

export default async function Page({ params }: Props) {
  return <ProductPage id={(await params).id} />;
}
