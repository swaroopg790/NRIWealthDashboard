
package com.nri.portfolio.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.nri.portfolio.model.Account;
import com.nri.portfolio.model.Asset;
import com.nri.portfolio.model.Portfolio;

@Service
public class PortfolioService {

    private static final double USD_TO_INR = 83.12;

    public Portfolio getPortfolioData(String filter) {
        List<Account> allAccounts = getAllAccounts();
        List<Account> filteredAccounts = filterAccountsByRegion(allAccounts, filter);
        
        double totalBalance = calculateTotalBalance(filteredAccounts);
        Map<String, Asset> assetAllocation = calculateAssetAllocation(filteredAccounts);
        
        Portfolio portfolio = new Portfolio(totalBalance, filteredAccounts, assetAllocation);
        
        Map<String, Double> rates = new HashMap<>();
        rates.put("USD_TO_INR", USD_TO_INR);
        portfolio.setCurrencyRates(rates);
        
        return portfolio;
    }

    public double calculateTotal(){
        List<Account> allAccounts = getAllAccounts();
        return calculateTotalBalance(allAccounts);
    }

    private List<Account> getAllAccounts() {
        List<Account> accounts = new ArrayList<>();
        
        // US Accounts
        accounts.add(new Account("us-1", "Schwab Invest", "US", 85200.00, "USD", "Brokerage"));
        accounts.add(new Account("us-2", "Fidelity Funds", "US", 54600.00, "USD", "Mutual Fund"));
        accounts.add(new Account("us-3", "Robinhood", "US", 23900.00, "USD", "Trading"));
        
        // India Accounts
        accounts.add(new Account("in-1", "HDFC Securities", "India", 45000.00, "INR", "Brokerage"));
        accounts.add(new Account("in-2", "SBI Mutual Fund", "India", 68000.00, "INR", "Mutual Fund"));
        accounts.add(new Account("in-3", "ICICI Bank", "India", 45500.00, "INR", "Savings"));
        
        return accounts;
    }

    private List<Account> filterAccountsByRegion(List<Account> accounts, String filter) {
        if ("US".equalsIgnoreCase(filter)) {
            return accounts.stream().filter(a -> "US".equals(a.getRegion())).toList();
        } else if ("India".equalsIgnoreCase(filter)) {
            return accounts.stream().filter(a -> "India".equals(a.getRegion())).toList();
        }
        return accounts;
    }

    private double calculateTotalBalance(List<Account> accounts) {
        return accounts.stream()
            .mapToDouble(account -> convertToUSD(account.getBalance(), account.getCurrency()))
            .sum();
    }

    private Map<String, Asset> calculateAssetAllocation(List<Account> accounts) {
        double total = calculateTotalBalance(accounts);
        
        Map<String, Asset> allocation = new LinkedHashMap<>();
        
        // Calculate allocation based on account types and sample distribution
        double stocks = total * 0.42;
        double realEstate = total * 0.35;
        double bonds = total * 0.18;
        double cash = total * 0.05;
        
        allocation.put("Stocks", new Asset("Stocks", stocks, "Stocks"));
        allocation.put("Real Estate", new Asset("Real Estate", realEstate, "Real Estate"));
        allocation.put("Bonds", new Asset("Bonds", bonds, "Bonds"));
        allocation.put("Cash", new Asset("Cash", cash, "Cash"));
        
        return allocation;
    }

    private double convertToUSD(double amount, String currency) {
        if ("INR".equalsIgnoreCase(currency)) {
            return amount / USD_TO_INR;
        }
        return amount;
    }

    public double convertCurrency(double amount, String fromCurrency, String toCurrency) {
        double inUSD = "USD".equalsIgnoreCase(fromCurrency) ? amount : amount / USD_TO_INR;
        return "USD".equalsIgnoreCase(toCurrency) ? inUSD : inUSD * USD_TO_INR;
    }
}
