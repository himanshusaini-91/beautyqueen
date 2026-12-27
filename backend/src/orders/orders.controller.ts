import { Body, Controller, Get, Headers, Param, Post } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

function resolveSessionId(headerValue?: string): string {
  const cleaned = (headerValue || '').trim();
  return cleaned.length > 0 ? cleaned.slice(0, 128) : 'default-session';
}

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(
    @Headers('x-session-id') sessionId: string | undefined,
    @Body() dto: CreateOrderDto,
  ) {
    return this.ordersService.createOrder(resolveSessionId(sessionId), dto);
  }

  @Get()
  findMine(@Headers('x-session-id') sessionId?: string) {
    return this.ordersService.findBySession(resolveSessionId(sessionId));
  }

  @Get(':orderNumber')
  findOne(@Param('orderNumber') orderNumber: string) {
    return this.ordersService.findByOrderNumber(orderNumber);
  }
}
