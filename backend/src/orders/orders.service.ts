import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CartService } from '../cart/cart.service';
import { calculateShippingFee } from '../common/constants';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order, OrderDocument, OrderItem } from './schemas/order.schema';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<OrderDocument>,
    private readonly cartService: CartService,
  ) {}

  private generateOrderNumber(): string {
    const stamp = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `BQ-${stamp}-${rand}`;
  }

  async createOrder(
    sessionId: string,
    dto: CreateOrderDto,
  ): Promise<OrderDocument> {
    const cart = await this.cartService.getCart(sessionId);

    if (!cart.items || cart.items.length === 0) {
      throw new BadRequestException(
        'Your bag is empty. Add a favorite before placing an order.',
      );
    }

    const items: OrderItem[] = cart.items.map((item) => ({
      productId: item.productId,
      slug: item.slug,
      name: item.name,
      price: item.price,
      image: item.image,
      placeholderColor: item.placeholderColor,
      quantity: item.quantity,
      lineTotal: item.price * item.quantity,
    }));

    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const shippingFee = calculateShippingFee(subtotal, dto.deliveryMethod);
    const total = subtotal + shippingFee;

    const order = await this.orderModel.create({
      orderNumber: this.generateOrderNumber(),
      sessionId,
      email: dto.email.trim(),
      firstName: dto.firstName.trim(),
      lastName: dto.lastName.trim(),
      streetAddress: dto.streetAddress.trim(),
      city: dto.city.trim(),
      pinCode: dto.pinCode.trim(),
      deliveryMethod: dto.deliveryMethod,
      items,
      subtotal,
      shippingFee,
      total,
      paymentMethod: 'Demo card',
      cardLast4: '4242',
      status: 'confirmed',
    });

    await this.cartService.clearCart(sessionId);
    return order;
  }

  async findBySession(sessionId: string): Promise<OrderDocument[]> {
    return this.orderModel
      .find({ sessionId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findByOrderNumber(orderNumber: string): Promise<OrderDocument> {
    const order = await this.orderModel.findOne({ orderNumber }).exec();
    if (!order) {
      throw new NotFoundException(`Order "${orderNumber}" not found`);
    }
    return order;
  }
}
