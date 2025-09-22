const gql = String.raw;
export const getProductsQuery = gql`
  {
    products(first: 10, query: "status:ACTIVE") {
      edges {
        node {
          title
          handle
          priceRangeV2 {
            minVariantPrice {
              amount
            }
          }
          images(first: 1) {
            edges {
              node {
                transformedSrc
                altText
              }
            }
          }
        }
      }
    }
  }
`;
// export const getProducts = async () => {
