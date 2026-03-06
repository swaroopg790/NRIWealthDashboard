package com.nri.portfolio.model;

public class Account {
    private String id;
    private String name;
    private String region;
    private double balance;
    private String currency;
    private String accountType;

    public Account(String id, String name, String region, double balance, String currency, String accountType) {
        this.id = id;
        this.name = name;
        this.region = region;
        this.balance = balance;
        this.currency = currency;
        this.accountType = accountType;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public double getBalance() {
        return balance;
    }

    public void setBalance(double balance) {
        this.balance = balance;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public String getAccountType() {
        return accountType;
    }

    public void setAccountType(String accountType) {
        this.accountType = accountType;
    }
}
