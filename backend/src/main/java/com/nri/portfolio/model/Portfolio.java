package com.nri.portfolio.model;

import java.util.List;
import java.util.Map;

public class Portfolio {
    private double totalBalance;
    private List<Account> accounts;
    private Map<String, Asset> assetAllocation;
    private Map<String, Double> currencyRates;

    public Portfolio() {
    }

    public Portfolio(double totalBalance, List<Account> accounts, Map<String, Asset> assetAllocation) {
        this.totalBalance = totalBalance;
        this.accounts = accounts;
        this.assetAllocation = assetAllocation;
    }

    public double getTotalBalance() {
        return totalBalance;
    }

    public void setTotalBalance(double totalBalance) {
        this.totalBalance = totalBalance;
    }

    public List<Account> getAccounts() {
        return accounts;
    }

    public void setAccounts(List<Account> accounts) {
        this.accounts = accounts;
    }

    public Map<String, Asset> getAssetAllocation() {
        return assetAllocation;
    }

    public void setAssetAllocation(Map<String, Asset> assetAllocation) {
        this.assetAllocation = assetAllocation;
    }

    public Map<String, Double> getCurrencyRates() {
        return currencyRates;
    }

    public void setCurrencyRates(Map<String, Double> currencyRates) {
        this.currencyRates = currencyRates;
    }
}
