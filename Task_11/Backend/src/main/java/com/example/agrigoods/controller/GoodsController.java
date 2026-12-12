
package com.example.agrigoods.controller;

import com.example.agrigoods.model.AgriGoods;
import com.example.agrigoods.service.GoodsService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/goods")
public class GoodsController {

    private final GoodsService goodsService;

    public GoodsController(GoodsService goodsService) {
        this.goodsService = goodsService;
    }

    // GET all goods
    @GetMapping
    public ResponseEntity<List<AgriGoods>> getAllGoods() {

        return ResponseEntity.ok(goodsService.getAllGoods());
    }

    // GET goods by ID
    @GetMapping("/{id}")
    public ResponseEntity<AgriGoods> getGoodsById(
            @PathVariable Integer id) {

        return ResponseEntity.ok(
                goodsService.getGoodsById(id)
        );
    }

    // POST new goods
    @PostMapping
    public ResponseEntity<AgriGoods> addGoods(
            @RequestBody AgriGoods goods) {

        AgriGoods savedGoods = goodsService.addGoods(goods);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedGoods);
    }

    // PUT update goods
    @PutMapping("/{id}")
    public ResponseEntity<AgriGoods> updateGoods(
            @PathVariable Integer id,
            @RequestBody AgriGoods goods) {

        return ResponseEntity.ok(
                goodsService.updateGoods(id, goods)
        );
    }

    // DELETE goods
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGoods(
            @PathVariable Integer id) {

        goodsService.deleteGoods(id);

        return ResponseEntity.noContent().build();
    }
}
