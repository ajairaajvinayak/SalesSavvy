package com.salessavvy.backend.controller;

import com.salessavvy.backend.dto.OrderResponse;
import com.salessavvy.backend.model.OrderStatus;
import com.salessavvy.backend.model.User;
import com.salessavvy.backend.service.OrderService;
import com.salessavvy.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final OrderService orderService;
    private final UserService userService;

    @GetMapping("/orders")
    public ResponseEntity<List<OrderResponse>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(@PathVariable Long id,
                                                           @RequestParam OrderStatus status) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, status));
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        List<OrderResponse> allOrders = orderService.getAllOrders();
        long totalOrders = allOrders.size();
        double totalRevenue = allOrders.stream()
                .mapToDouble(o -> o.getTotalAmount().doubleValue())
                .sum();
        long totalUsers = userService.getAllUsers().size();

        return ResponseEntity.ok(Map.of(
                "totalOrders", totalOrders,
                "totalRevenue", totalRevenue,
                "totalUsers", totalUsers
        ));
    }
}
