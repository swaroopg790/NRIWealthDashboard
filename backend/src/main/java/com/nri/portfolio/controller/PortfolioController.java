
package com.nri.portfolio.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.nri.portfolio.model.Portfolio;
import com.nri.portfolio.service.PortfolioService;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = "*")
public class PortfolioController {

    @Autowired
    private PortfolioService portfolioService;

    @GetMapping("/data")
    public Portfolio getPortfolioData(
        @RequestParam(defaultValue = "All") String filter
    ) {
        return portfolioService.getPortfolioData(filter);
    }

    @GetMapping("/total")
    public Double getTotalValue(){
        return portfolioService.calculateTotal();
    }

    @PostMapping("/convert")
    public double convertCurrency(
        @RequestParam double amount,
        @RequestParam String from,
        @RequestParam String to
    ) {
        return portfolioService.convertCurrency(amount, from, to);
    }
}
