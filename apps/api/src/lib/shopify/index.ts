// import { getProductsQuery } from './queries/getProducts';

// export const shopifyFetch = async (query: string, variables = {}) => {
//   try {
//     const response = await fetch(
//       `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2023-10/graphql.json`,
//       {
//         method: 'POST',
//         headers: {
//           cache: 'force-cache',
//           'Content-Type': 'application/json',
//           'X-Shopify-Storefront-Access-Token':
//             process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN || '',
//         },
//         body: JSON.stringify({
//           query,
//           variables,
//         }),
//       },
//     );

//     const data = await response.json();
//     return data;
//   } catch (error) {
//     console.error('Error fetching Shopify data:', error);
//     throw new Error('Failed to fetch Shopify data');
//   }
// };

// export const fetchProducts = async () => {
//   const response = await fetch(
//     `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2023-10/graphql.json`,
//     {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'X-Shopify-Storefront-Access-Token':
//           process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN || '',
//       },
//       body: JSON.stringify({
//         query: getProductsQuery,
//       }),
//     },
//   );

//   const data = await response.json();
//   return data.data.products.edges.map((edge: any) => edge.node);
// };
