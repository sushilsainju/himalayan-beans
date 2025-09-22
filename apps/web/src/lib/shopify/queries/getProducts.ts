export const getProductsQuery =
  // GraphQL
  `
  {
      products(first: 10, query: "status:ACTIVE") {
      edges {
        node        {
          id
          title
          description
          images(first: 1) {
            edges {
              node {
                id
                url
                altText
              }
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
                priceV2 {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
  `;
// export const getProducts = async () => {
