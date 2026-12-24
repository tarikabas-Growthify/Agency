import { getCollection } from 'astro:content';

// Services du menu, du pied de page et des listes, dans l'ordre.
// Les pages rattachées à un service (champ « parent », ex. Shopify) ont leur page mais n'apparaissent pas ici.
export async function getMainServices() {
  return (await getCollection('services'))
    .filter((s) => !s.data.parent)
    .sort((a, b) => a.data.order - b.data.order);
}
