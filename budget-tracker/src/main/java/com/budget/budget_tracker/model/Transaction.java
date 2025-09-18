package com.budget.budget_tracker.model;

public class Transaction {
    private int id;
    private String description;
    private double amount;
    private String type; // "income" or "expense"

    public Transaction() {}

    public Transaction(int id, String description, double amount, String type) {
        this.id = id;
        this.description = description;
        this.amount = amount;
        this.type = type;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
}
