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
          variants(first: 1) {
            edges {
              node {
                id
              }
            }
          }
          id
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

export const getProductByHandleQuery = (handle: string) => gql`
  {
    productByHandle(handle: "${handle}") {
      id
      handle
      title
      images(first: 20) {
        edges {
          node {
            id
            transformedSrc
            url
          }
        }
      }
      productType
      description
      vendor
      priceRangeV2 {
        minVariantPrice {
          amount
          currencyCode
        }
        maxVariantPrice {
          amount
          currencyCode
        }
      }
    }
  }
`;

export const checkOutQuery = gql`
  mutation CheckoutCreate($lineItems: [CheckoutLineItemInput!]!) {
    checkoutCreate(input: { lineItems: $lineItems }) {
      checkout {
        id
        webUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`;
