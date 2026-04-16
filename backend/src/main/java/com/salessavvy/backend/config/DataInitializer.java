package com.salessavvy.backend.config;

import com.salessavvy.backend.model.Product;
import com.salessavvy.backend.model.Role;
import com.salessavvy.backend.model.User;
import com.salessavvy.backend.repository.ProductRepository;
import com.salessavvy.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Create Admin User
        if (!userRepository.existsByUsername("admin")) {
            User admin = User.builder()
                    .username("admin")
                    .email("admin@salessavvy.com")
                    .password(passwordEncoder.encode("ajjay1234"))
                    .role(Role.ADMIN)
                    .build();
            userRepository.save(admin);
        }

        // Seed Sample Products
        if (productRepository.count() == 0) {
            List<Product> sampleProducts = List.of(
                Product.builder().name("MacBook Pro 16\"").description("M3 Max, 64GB RAM, 2TB SSD").price(new BigDecimal("3499.00")).stock(15).category("Electronics").imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80").build(),
                Product.builder().name("Sony WH-1000XM5").description("Wireless Noise Canceling Headphones").price(new BigDecimal("398.00")).stock(50).category("Electronics").imageUrl("https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80").build(),
                Product.builder().name("Ergonomic Office Chair").description("Mesh back, adjustable lumbar support").price(new BigDecimal("299.99")).stock(30).category("Furniture").imageUrl("https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=800&q=80").build(),
                Product.builder().name("Mechanical Keyboard").description("Cherry MX Brown switches, RGB").price(new BigDecimal("129.50")).stock(100).category("Accessories").imageUrl("https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80").build(),
                Product.builder().name("Smart Coffee Maker").description("WiFi-enabled, programmable").price(new BigDecimal("149.00")).stock(25).category("Appliances").imageUrl("https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80").build(),
                Product.builder().name("Leather Backpack").description("Premium full-grain leather, fits 15\" laptop").price(new BigDecimal("189.00")).stock(40).category("Fashion").imageUrl("https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80").build(),
                Product.builder().name("4K UltraWide Monitor").description("34\" Curved Display, 144Hz").price(new BigDecimal("799.00")).stock(10).category("Electronics").imageUrl("https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80").build(),
                Product.builder().name("Standing Desk").description("Electric height adjustable, memory presets").price(new BigDecimal("450.00")).stock(20).category("Furniture").imageUrl("https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800&q=80").build(),
                Product.builder().name("Fitness Smartwatch").description("Heart rate, GPS, waterproof").price(new BigDecimal("199.99")).stock(60).category("Electronics").imageUrl("https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80").build(),
                Product.builder().name("Yoga Mat").description("Eco-friendly, non-slip").price(new BigDecimal("29.99")).stock(200).category("Fitness").imageUrl("https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800&q=80").build()
            );
            productRepository.saveAll(sampleProducts);
        }
    }
}
