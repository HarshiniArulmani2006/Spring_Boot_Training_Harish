
package com.example.agrigoods.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "agri_goods")
public class AgriGoods {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String goodsName;

    private String category;

    private Integer quantity;

    private String unit;

    private BigDecimal price;

    private String location;

    public AgriGoods() {
    }

    public AgriGoods(String goodsName, String category,
                     Integer quantity, String unit,
                     BigDecimal price, String location) {

        this.goodsName = goodsName;
        this.category = category;
        this.quantity = quantity;
        this.unit = unit;
        this.price = price;
        this.location = location;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getGoodsName() {
        return goodsName;
    }

    public void setGoodsName(String goodsName) {
        this.goodsName = goodsName;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getUnit() {
        return unit;
    }

    public void setUnit(String unit) {
        this.unit = unit;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}
