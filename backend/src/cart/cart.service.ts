import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  FREE_SHIPPING_THRESHOLD,
  calculateShippingFee,
} from '../common/constants';
import { ProductsService } from '../products/products.service';
import { Cart, CartDocument, CartItem } from './schemas/cart.schema';
import { Product, ProductDocument } from '../products/schemas/product.schema';

export interface CartResponse {
  sessionId: string;
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  qualifiesForFreeShipping: boolean;
}

@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart.name)
    private readonly cartModel: Model<CartDocument>,
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
    private readonly productsService: ProductsService,
  ) {}

  private toResponse(cart: CartDocument): CartResponse {
    const items = cart.items || [];
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
    const freeShippingRemaining = Math.max(
      0,
      FREE_SHIPPING_THRESHOLD - subtotal,
    );
    const shippingFee = calculateShippingFee(subtotal, 'standard');
    const total = subtotal + shippingFee;

    return {
      sessionId: cart.sessionId,
      items,
      itemCount,
      subtotal,
      shippingFee,
      total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      freeShippingRemaining,
      qualifiesForFreeShipping,
    };
  }

  async getOrCreateCart(sessionId: string): Promise<CartDocument> {
    let cart = await this.cartModel.findOne({ sessionId }).exec();

    if (!cart) {
      // Seed a new visitor's bag with the two initial BeautyQueen favorites
      const starterProducts = await this.productModel
        .find({ slug: { $in: ['petal-dew-serum', 'cloud-veil-cream'] } })
        .sort({ sortOrder: 1 })
        .exec();

      const starterItems: CartItem[] = starterProducts.map((product) => ({
        productId: String(product._id),
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        price: product.price,
        image: product.image,
        placeholderColor: product.placeholderColor,
        quantity: 1,
      }));

      cart = await this.cartModel.create({
        sessionId,
        items: starterItems,
        seeded: true,
      });
    }

    return cart;
  }

  async getCart(sessionId: string): Promise<CartResponse> {
    const cart = await this.getOrCreateCart(sessionId);
    return this.toResponse(cart);
  }

  async addItem(
    sessionId: string,
    productId: string,
    quantity = 1,
  ): Promise<CartResponse> {
    const cart = await this.getOrCreateCart(sessionId);
    const product = await this.productsService.findByIdOrSlug(productId);
    const normalizedId = String(product._id);

    const existing = cart.items.find(
      (item) => item.productId === normalizedId || item.slug === product.slug,
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({
        productId: normalizedId,
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        price: product.price,
        image: product.image,
        placeholderColor: product.placeholderColor,
        quantity,
      });
    }

    cart.markModified('items');
    await cart.save();
    return this.toResponse(cart);
  }

  async updateItemQuantity(
    sessionId: string,
    productId: string,
    quantity: number,
  ): Promise<CartResponse> {
    const cart = await this.getOrCreateCart(sessionId);

    if (quantity <= 0) {
      cart.items = cart.items.filter(
        (item) => item.productId !== productId && item.slug !== productId,
      );
    } else {
      const existing = cart.items.find(
        (item) => item.productId === productId || item.slug === productId,
      );
      if (existing) {
        existing.quantity = quantity;
      }
    }

    cart.markModified('items');
    await cart.save();
    return this.toResponse(cart);
  }

  async removeItem(sessionId: string, productId: string): Promise<CartResponse> {
    return this.updateItemQuantity(sessionId, productId, 0);
  }

  async clearCart(sessionId: string): Promise<CartResponse> {
    const cart = await this.getOrCreateCart(sessionId);
    cart.items = [];
    cart.markModified('items');
    await cart.save();
    return this.toResponse(cart);
  }
}
