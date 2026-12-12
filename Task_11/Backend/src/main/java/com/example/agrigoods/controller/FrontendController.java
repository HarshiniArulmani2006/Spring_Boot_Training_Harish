package com.example.agrigoods.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class FrontendController {

    @GetMapping({"/", "/login", "/register", "/goods", "/add-goods"})
    public String showFrontend() {
        return "forward:/index.html";
    }
}