import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { Product } from '@himalayan-brew/types';

type GraphQLResponse<T> = {
  data: T;
  errors?: Array<{ message: string }>;
};

// Minimal types for the Shopify GraphQL product shape we care about
type ShopifyImageNode = { transformedSrc?: string; url?: string };
type ShopifyImageEdge = { node?: ShopifyImageNode };
type ShopifyImages = { edges?: ShopifyImageEdge[] };

type ShopifyPrice = { amount?: string };
type ShopifyPriceRange = { minVariantPrice?: ShopifyPrice };

type ShopifyProductRaw = {
  id?: string;
  handle?: string;
  title?: string;
  name?: string;
  description?: string;
  body_html?: string;
  images?: ShopifyImages;
  priceRangeV2?: ShopifyPriceRange;
  productType?: string;
  type?: string;
  metafields?: Record<string, any>;
  availableForSale?: boolean;
  vendor?: string;
  roastLevel?: string;
  origin?: string;
  tastingNotes?: string[];
  rating?: number;
};

@Injectable()
export class ShopifyService {
  constructor(private httpService: HttpService) {}
  private storeDomain = process.env.SHOPIFY_STORE_DOMAIN;
  private storefrontToken = process.env.SHOPIFY_ADMIN_TOKEN;
  private adminToken = process.env.SHOPIFY_ADMIN_TOKEN;
  private apiVersion = process.env.SHOPIFY_API_VERSION || '2025-07';

  private mapToProduct(raw: ShopifyProductRaw): Product {
    // Normalize and default fields
    const id = String(raw?.handle ?? raw?.id ?? '');

    const priceAmount = raw?.priceRangeV2?.minVariantPrice?.amount;
    const price = priceAmount ? parseFloat(String(priceAmount)) : 0;

    const imageUrl =
      raw?.images?.edges && raw.images.edges.length > 0
        ? raw.images.edges[0]?.node?.transformedSrc ||
          raw.images.edges[0]?.node?.url ||
          ''
        : '';
    const images = raw?.images?.edges?.map((edge) => edge.node) ?? [];
    const title = raw?.title ?? raw?.name ?? '';
    const description = raw?.description ?? raw?.body_html ?? '';
    const category = raw?.productType ?? raw?.type ?? 'Coffee';
    const scaScore = Number(raw?.metafields?.scaScore) || 0;

    // Return object shaped as app's Product/Coffee type
    return {
      id,
      name: title,
      title,
      description,
      price,
      imageUrl,
      images,
      category,
      roastLevel: raw?.roastLevel ?? undefined,
      origin: raw?.origin ?? raw?.vendor ?? undefined,
      tastingNotes: raw?.tastingNotes ?? undefined,
      inStock: raw?.availableForSale ?? true,
      rating: raw?.rating ?? undefined,
      scaScore,
      quantity: 0,
    } as unknown as Product;
  }

  // Generic fetch that returns the parsed GraphQL response (typed)
  async fetchStorefront<T = any>(
    query: string,
    variables = {},
  ): Promise<GraphQLResponse<T>> {
    const url = `https://${this.storeDomain}/admin/api/${this.apiVersion}/graphql.json`;
    const response$ = this.httpService.post<GraphQLResponse<T>>(
      url,
      { query, variables },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': this.adminToken,
        },
      },
    );

    const axiosRes = await firstValueFrom(response$);
    return axiosRes.data;
  }

  // Convenience helper that runs a product query and maps results to app Product[]
  async fetchProducts(query: string, variables = {}): Promise<Product[]> {
    try {
      const response = await this.fetchStorefront<{
        products: { edges?: { node?: ShopifyProductRaw }[] };
      }>(query, variables);

      const productsEdges = response?.data?.products?.edges ?? [];
      const products = productsEdges.map((edge) =>
        this.mapToProduct(edge.node ?? {}),
      );
      return products;
    } catch (error) {
      console.error('Error fetching Shopify Admin API:', error);
      return [];
    }
  }

  async getProductById(query: string, variables = {}): Promise<Product | null> {
    const response = await this.fetchStorefront<{
      productByHandle: ShopifyProductRaw | null;
    }>(query, variables);
    const rawData = response?.data?.productByHandle ?? null;

    if (!rawData) {
      // No product found for the given handle / id
      return null;
    }

    // Map the raw Shopify product into our app Product shape
    return this.mapToProduct(rawData);
  }
}
