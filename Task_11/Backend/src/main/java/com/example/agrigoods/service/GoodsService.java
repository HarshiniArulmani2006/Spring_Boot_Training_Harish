
package com.example.agrigoods.service;

import com.example.agrigoods.model.AgriGoods;
import com.example.agrigoods.repository.GoodsRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GoodsService {

    private final GoodsRepository goodsRepository;

    public GoodsService(GoodsRepository goodsRepository) {
        this.goodsRepository = goodsRepository;
    }

    // GET all goods
    public List<AgriGoods> getAllGoods() {
        return goodsRepository.findAll();
    }

    // GET goods by ID
    public AgriGoods getGoodsById(Integer id) {
        return goodsRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Goods not found with ID: " + id));
    }

    // POST new goods
    public AgriGoods addGoods(AgriGoods goods) {
        goods.setId(null);
        return goodsRepository.save(goods);
    }

    // PUT update goods
    public AgriGoods updateGoods(Integer id, AgriGoods updatedGoods) {

        AgriGoods existingGoods = getGoodsById(id);

        existingGoods.setGoodsName(updatedGoods.getGoodsName());
        existingGoods.setCategory(updatedGoods.getCategory());
        existingGoods.setQuantity(updatedGoods.getQuantity());
        existingGoods.setUnit(updatedGoods.getUnit());
        existingGoods.setPrice(updatedGoods.getPrice());
        existingGoods.setLocation(updatedGoods.getLocation());

        return goodsRepository.save(existingGoods);
    }

    // DELETE goods
    public void deleteGoods(Integer id) {

        AgriGoods existingGoods = getGoodsById(id);

        goodsRepository.delete(existingGoods);
    }
}
