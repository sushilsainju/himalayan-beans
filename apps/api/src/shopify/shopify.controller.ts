import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ShopifyService } from './shopify.service';
import {
  getProductByHandleQuery,
  getProductsQuery,
} from 'src/lib/shopify/queries/getProducts';
import { Product } from '@himalayan-brew/types';

@Controller('shopify')
export class ShopifyController {
  constructor(private readonly shopifyService: ShopifyService) {}

  @Get('products')
  async getProducts() {
    const query = getProductsQuery;
    const response = (await this.shopifyService.fetchProducts(
      query,
    )) as unknown as {
      data: {
        products: {
          edges: Array<{
            node: {
              id: string;
              title: string;
              description: string;
              images: {
                edges: Array<{ node: { url: string; altText: string | null } }>;
              };
              variants: {
                edges: Array<{
                  node: {
                    id: string;
                    price: { amount: string; currencyCode: string };
                  };
                }>;
              };
            };
          }>;
        };
      };
    };
    return response;
  }

  @Get('products/:id')
  async getProductById(@Param('id') id: string) {
    const query = getProductByHandleQuery(id);
    const response = await this.shopifyService.getProductById(query, {
      handle: id,
    });
    if (!response) {
      return { message: 'Product not found' };
    }
    return response;
  }

  @Post('checkout')
  async checkout(@Body('cartItems') cartItems: Product[]) {
    // Map Product[] to only include id and quantity for createCheckout
    const lineItems = cartItems.map((item) => ({
      variantId: item.variantId,
      quantity: item.quantity ?? 1,
    }));

    const url = await this.shopifyService.createCheckout(lineItems);
    return { url };
  }
}
