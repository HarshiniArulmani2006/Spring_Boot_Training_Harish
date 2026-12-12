
package com.example.agrigoods.repository;

import com.example.agrigoods.model.AgriGoods;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GoodsRepository extends JpaRepository<AgriGoods, Integer> {

}
