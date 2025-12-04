package com.billingsoftware.service;

import com.billingsoftware.io.OrderRequest;
import com.billingsoftware.io.OrderResponse;
import com.billingsoftware.io.PaymentVerificationRequest;



import java.time.LocalDate;
import java.util.List;

public interface OrderService {

    OrderResponse createdOrder(OrderRequest request);

    void deleteOrder(String orderId);

    List<OrderResponse> getLatestOrders();

    OrderResponse verifyPayment(PaymentVerificationRequest request);

    Double sumSalesByDate(LocalDate date);

    Long countByOrderDate(LocalDate date);

    List<OrderResponse> findRecentOrders();
}
